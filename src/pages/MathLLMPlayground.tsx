import Header from "@/components/Header";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAnalytics } from "@/hooks/use-analytics";
import { useToast } from "@/hooks/use-toast";
import { getApiBaseUrl, presignAndUploadImage, streamTextFromSseResponse } from "@/lib/api";
import { cn } from "@/lib/utils";
import { ImagePlus, Square, Trash2, Send, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { useEffect, useMemo, useRef, useState, type ClipboardEvent, type DragEvent } from "react";
import { useAuth } from "@/auth/AuthProvider";

const ENDPOINT_PATH = "/v1/chat/b2c/completions";
const MODEL_OPTIONS = [
  { value: "Ramanujan-v1-instruct", label: "Ramanujan-v1-instruct", stream: true },
  { value: "Ramanujan-v1-thinking", label: "Ramanujan-v1-thinking", stream: true },
] as const;
const DEFAULT_MODEL = MODEL_OPTIONS[1].value;

function normalizeLatexInMarkdown(markdown: string) {
  const lines = markdown.replaceAll("\\r\\n", "\\n").split("\\n");
  const out: string[] = [];
  let inCodeFence = false;
  let inMathBlock = false;

  const flushMath = () => {
    if (inMathBlock) {
      out.push("$$");
      inMathBlock = false;
    }
  };

  const isLikelyLatexLine = (line: string) => {
    const trimmed = line.trim();
    if (trimmed.length === 0) return false;
    if (trimmed.startsWith("$$") || trimmed.startsWith("$")) return false;
    if (trimmed.startsWith("\\[") || trimmed.startsWith("\\(") || trimmed.startsWith("\\]") || trimmed.startsWith("\\)")) return true;
    if (trimmed.startsWith("\\begin{") || trimmed.startsWith("\\end{")) return true;
    if (/^\\\\[A-Za-z]+/.test(trimmed)) return true;
    if (/(\\frac\{|\\int|\\lim|\\sum|\\prod|\\sqrt\{|\\cdot|\\times|\\alpha|\\beta|\\gamma|\\theta|\\pi|\\sin|\\cos|\\tan|\\log|\\ln)/.test(trimmed)) {
      return true;
    }
    return false;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      flushMath();
      inCodeFence = !inCodeFence;
      out.push(line);
      continue;
    }

    if (inCodeFence) {
      out.push(line);
      continue;
    }

    if (trimmed.startsWith("$$")) {
      flushMath();
      out.push(line);
      continue;
    }

    if (inMathBlock) {
      if (trimmed.length === 0) {
        flushMath();
        out.push(line);
        continue;
      }

      if (isLikelyLatexLine(line)) {
        out.push(line);
        continue;
      }

      flushMath();
      out.push(line);
      continue;
    }

    if (isLikelyLatexLine(line)) {
      out.push("$$");
      inMathBlock = true;
      out.push(line);
      continue;
    }

    out.push(line);
  }

  flushMath();
  return out.join("\\n");
}

interface Message {
  role: "user" | "assistant";
  content: string;
  image?: string;
  imageName?: string;
  remoteImageUri?: string;
}

const MathLLMPlayground = () => {
  const { toast } = useToast();
  const { logPageView } = useAnalytics();
  const { getIdToken } = useAuth();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const [model, setModel] = useState<"Ramanujan-v1-instruct" | "Ramanujan-v1-thinking">(() => {
    if (location.state?.selectedModel) {
      const passed = location.state.selectedModel.toLowerCase();
      // normalized check
      const found = MODEL_OPTIONS.find(opt => opt.value.toLowerCase() === passed);
      if (found) return found.value;
    }
    return DEFAULT_MODEL;
  });
  const [systemPrompt, setSystemPrompt] = useState(
    "You are a mathematics teachers named Divya, answer the questions and explain each steps along the way",
  );
  const [temperature, setTemperature] = useState("0.7");
  const [maxTokens, setMaxTokens] = useState("8192");
  const [topP, setTopP] = useState("0.95");
  const [topK, setTopK] = useState("20");
  const [minP, setMinP] = useState("0.00");
  const [questionLatex, setQuestionLatex] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const apiBaseUrl = useMemo(() => getApiBaseUrl(), []);

  const imagePreviewUrl = useMemo(() => {
    if (!imageFile) return null;
    return URL.createObjectURL(imageFile);
  }, [imageFile]);

  useEffect(() => {
    logPageView("MathLLM Playground");
  }, [logPageView]);

  useEffect(() => {
    return () => {
      // Cleanup object URL only if we are unmounting or changing file
      // We don't want to revoke immediately if we are just submitting
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const clampTemperature = (value: number) => {
    if (!Number.isFinite(value)) return 0.7;
    return Math.max(0, Math.min(1, value));
  };

  const setImageFromFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Unsupported file",
        description: "Please upload a valid image file.",
        variant: "destructive",
      });
      return;
    }

    setImageFile(file);
  };

  const handleFilePicked = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setImageFromFile(files[0]);
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.kind === "file") {
        const file = item.getAsFile();
        if (file) {
          setImageFromFile(file);
          event.preventDefault();
          return;
        }
      }
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const file = event.dataTransfer.files?.[0];
    if (file) {
      setImageFromFile(file);
    }
  };

  const stopStreaming = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  };

  // Helper to identify retry commands
  const isRetryCommand = (text: string) => {
    const normalized = text.trim().toLowerCase();
    return normalized === "try again" || normalized === "retry" || normalized === "regenerate";
  };

  const handleRegenerate = () => {
    // Find last SUBSTANTIVE user message (skip "try again" messages)
    const reversedMessages = [...messages].reverse();
    // We want the last message that IS from user AND IS NOT a retry command
    // But if the user just typed "try again", we want to regenerate *what came before that*.
    // So if the last message in history is "try again", we skip it.

    let lastUserMessage = reversedMessages.find(m => m.role === "user" && !isRetryCommand(m.content));

    // Fallback: if somehow everything is "try again", maybe allow it (shouldn't happen with normal usage)
    if (lastUserMessage) {
      // Re-submit the content, image, and remote URI of the original message
      handleSubmit(lastUserMessage.content, lastUserMessage.image, lastUserMessage.remoteImageUri);
    }
  };

  const handleSubmit = async (overrideQuestion?: string, overrideImage?: string, overrideRemoteImageUri?: string) => {
    let inputContent = overrideQuestion ?? questionLatex;
    const inputImageFile = overrideQuestion ? null : imageFile;
    const isOverride = !!overrideQuestion;

    // Check if the current input is a retry command itself
    const isRetryInput = isRetryCommand(inputContent) && !inputImageFile && !isOverride;

    let payloadContent: string;
    let payloadRemoteImageUri: string | undefined;

    if (isRetryInput) {
      // If the user typed "try again", we need to find what they want to try again
      // Look back in history for the last substantive message
      const lastUserMessage = [...messages].reverse().find(m => m.role === "user" && !isRetryCommand(m.content));
      if (lastUserMessage) {
        // We use the OLD content for the API payload, but we'll still render "try again" in the UI (see below)
        payloadContent = lastUserMessage.content;
        payloadRemoteImageUri = lastUserMessage.remoteImageUri;
      } else {
        // No previous context? Just send "try again" (will likely fail contextually, but correctly handled)
        payloadContent = inputContent;
        payloadRemoteImageUri = undefined;
      }
    } else {
      payloadContent = inputContent;
      payloadRemoteImageUri = overrideRemoteImageUri;
    }

    const hasAnyInput = inputContent.trim().length > 0 || !!inputImageFile || (isOverride && (!!overrideImage || !!overrideRemoteImageUri));
    if (!hasAnyInput) {
      toast({
        title: "Add an image or a question",
        description: "Paste/upload an image, or enter a LaTeX question to continue.",
        variant: "destructive",
      });
      return;
    }

    if (isStreaming) {
      stopStreaming();
    }

    // Capture current values to use (for UI rendering)
    const currentQuestion = inputContent;
    const currentImageFile = inputImageFile;
    const currentImagePreview = overrideImage ?? imagePreviewUrl;

    // For Logic/Payload, use the resolved payload values
    // If it was a retry input, we want to USE the old payload content/uri, but RENDER the new input ("try again") logic is tricky.
    // Actually, if we intercept here, we should update `currentRemoteImageUri` to use the payload one if available.

    let currentRemoteImageUri = payloadRemoteImageUri; // This comes from our search above

    // Reset Input State only if it's a new submission
    if (!isOverride) {
      setQuestionLatex("");
      setImageFile(null);
    }

    setIsStreaming(true);

    // 1. Add User Message
    const userMessage: Message = {
      role: "user",
      content: currentQuestion,
      image: currentImagePreview || undefined,
      imageName: currentImageFile?.name,
      // We don't have the new URI yet for a fresh file, but we might for regeneration
      remoteImageUri: currentRemoteImageUri,
    };

    // Add User Message and Placeholder Assistant Message
    setMessages((prev) => [
      ...prev,
      userMessage,
      { role: "assistant", content: "" }
    ]);


    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const url = `${apiBaseUrl}${ENDPOINT_PATH}`;

      const idToken = await getIdToken();
      if (!idToken) {
        toast({
          title: "Not authenticated",
          description: "Please sign in again to continue.",
          variant: "destructive",
        });
        setIsStreaming(false);
        return;
      }

      const temperatureNumber = Number(temperature);
      const resolvedTemperature = clampTemperature(temperatureNumber);

      // Parse advanced parameters
      const parsedMaxTokens = parseInt(maxTokens);
      const maxTokensNum = isNaN(parsedMaxTokens) ? 8192 : parsedMaxTokens;

      const parsedTopP = parseFloat(topP);
      const topPNum = isNaN(parsedTopP) ? 0.95 : parsedTopP;

      const parsedTopK = parseInt(topK);
      const topKNum = isNaN(parsedTopK) ? 20 : parsedTopK;

      const parsedMinP = parseFloat(minP);
      const minPNum = isNaN(parsedMinP) ? 0.00 : parsedMinP;

      const content: Array<Record<string, unknown>> = [];
      // Use payloadContent (which might be the old message) for the API request
      if (payloadContent.trim().length > 0) {
        content.push({
          type: "text",
          text: payloadContent,
        });
      }

      if (currentImageFile) {
        const presignResult = await presignAndUploadImage({
          apiBaseUrl,
          idToken,
          file: currentImageFile,
        });

        // Store the GCS URI for future context retention (regenerate)
        currentRemoteImageUri = presignResult.gcs_uri;

        // Update the user message in state with the new URI so it can be used for regeneration later
        setMessages(prev => {
          const newMsgs = [...prev];
          const lastUserIdx = newMsgs.map(m => m.role).lastIndexOf("user");
          if (lastUserIdx !== -1) {
            newMsgs[lastUserIdx] = { ...newMsgs[lastUserIdx], remoteImageUri: currentRemoteImageUri };
          }
          return newMsgs;
        });

        content.push({
          type: "image_url",
          image_url: {
            url: presignResult.gcs_uri,
          },
        });
      } else if (currentRemoteImageUri) {
        // REGENERATION CASE: Use the existing remote URI
        content.push({
          type: "image_url",
          image_url: {
            url: currentRemoteImageUri,
          },
        });
      }

      const payload = {
        model,
        messages: [
          {
            role: "user",
            content,
          },
        ],
        system_prompt: systemPrompt,
        temperature: resolvedTemperature,
        max_tokens: maxTokensNum,
        top_p: topPNum,
        top_k: topKNum,
        min_p: minPNum,
        stream: MODEL_OPTIONS.find((opt) => opt.value === model)?.stream ?? true,
      };

      console.log("📦 MathLLM Request Payload:", {
        model: payload.model,
        temperature: payload.temperature,
        max_tokens: payload.max_tokens,
        top_p: payload.top_p,
        top_k: payload.top_k,
        min_p: payload.min_p,
        messages: payload.messages,
        full_payload: payload
      });

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Request failed (${response.status})`);
      }

      await streamTextFromSseResponse(
        response,
        (chunk) => {
          // STRICT OUTPUT SANITIZATION
          if (!chunk || chunk.trim().length === 0) return;

          if (chunk.trim().startsWith("{")) {
            try {
              const parsed = JSON.parse(chunk);
              if (parsed.id || parsed.object || parsed.created || parsed.model || parsed.choices) {
                return;
              }
            } catch (e) {
              // Not valid JSON
            }
          }

          if (chunk.includes("[DONE]")) return;

          setMessages((prev) => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage.role === "assistant") {
              lastMessage.content += chunk;
            }
            return newMessages;
          });
        },
        controller.signal,
      );
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      const message = error instanceof Error ? error.message : "Unexpected error";
      toast({
        title: "Request failed",
        description: message,
        variant: "destructive",
      });

      // Append error message to assistant response
      setMessages((prev) => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage.role === "assistant") {
          lastMessage.content += `\n\n*[Error: ${message}]*`;
        }
        return newMessages;
      });

    } finally {
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background-dark text-white overflow-hidden">
      <Header />

      <main className="flex-1 flex min-h-0">
        {/* Sidebar - Configuration */}
        <div className="w-[300px] flex-shrink-0 border-r border-border-dark flex flex-col bg-background-dark p-4 gap-6 overflow-y-auto z-10 hidden md:flex">
          {/* Model Selection */}
          <div className="space-y-2">
            <Label htmlFor="mathllm-model" className="text-text-dim text-xs font-semibold uppercase tracking-wider">Model</Label>
            <Select value={model} onValueChange={(val) => setModel(val as "Ramanujan-v1-instruct" | "Ramanujan-v1-thinking")} disabled={isStreaming}>
              <SelectTrigger className="bg-background-dark border-border-dark text-white font-mono h-10">
                <SelectValue placeholder="Select a model" />
              </SelectTrigger>
              <SelectContent className="bg-background-dark border-border-dark text-white">
                {MODEL_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* System Prompt */}
          <div className="space-y-2">
            <Label htmlFor="mathllm-system" className="text-text-dim text-xs font-semibold uppercase tracking-wider">System Prompt</Label>
            <Textarea
              id="mathllm-system"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="min-h-[160px] font-mono bg-background-dark/50 border-border-dark text-white resize-none text-sm leading-relaxed p-3"
              disabled={isStreaming}
            />
          </div>

          {/* Parameters */}
          <div className="space-y-6 pt-4 border-t border-border-dark">

            {/* Max Tokens */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="mathllm-maxtokens" className="text-text-dim text-xs font-semibold uppercase tracking-wider">Max Tokens</Label>
                <div className="bg-white/10 px-2 py-0.5 rounded">
                  <Input
                    type="number"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(e.target.value)}
                    className="h-5 w-16 p-0 border-0 bg-transparent text-right text-xs font-mono text-white focus-visible:ring-0"
                  />
                </div>
              </div>
              <Slider
                max={32000}
                step={1}
                value={[isNaN(parseInt(maxTokens)) ? 8192 : parseInt(maxTokens)]}
                onValueChange={([val]) => setMaxTokens(val.toString())}
                disabled={isStreaming}
                className="[&_.bg-primary]:bg-white [&_.border-primary]:border-white/50 [&_.bg-secondary]:bg-white/10"
              />
            </div>

            {/* Temperature */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="mathllm-temp" className="text-text-dim text-xs font-semibold uppercase tracking-wider">Temperature</Label>
                <div className="bg-white/10 px-2 py-0.5 rounded">
                  <Input
                    type="number"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    className="h-5 w-12 p-0 border-0 bg-transparent text-right text-xs font-mono text-white focus-visible:ring-0"
                  />
                </div>
              </div>
              <Slider
                max={1}
                step={0.1}
                value={[isNaN(parseFloat(temperature)) ? 0.7 : parseFloat(temperature)]}
                onValueChange={([val]) => setTemperature(val.toString())}
                disabled={isStreaming}
                className="[&_.bg-primary]:bg-white [&_.border-primary]:border-white/50 [&_.bg-secondary]:bg-white/10"
              />
            </div>

            {/* Top-P */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="mathllm-topp" className="text-text-dim text-xs font-semibold uppercase tracking-wider">Top-P</Label>
                <div className="bg-white/10 px-2 py-0.5 rounded">
                  <Input
                    type="number"
                    value={topP}
                    onChange={(e) => setTopP(e.target.value)}
                    className="h-5 w-12 p-0 border-0 bg-transparent text-right text-xs font-mono text-white focus-visible:ring-0"
                  />
                </div>
              </div>
              <Slider
                max={1}
                step={0.01}
                value={[isNaN(parseFloat(topP)) ? 0.95 : parseFloat(topP)]}
                onValueChange={([val]) => setTopP(val.toString())}
                disabled={isStreaming}
                className="[&_.bg-primary]:bg-white [&_.border-primary]:border-white/50 [&_.bg-secondary]:bg-white/10"
              />
            </div>

            {/* Top-K */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="mathllm-topk" className="text-text-dim text-xs font-semibold uppercase tracking-wider">Top-K</Label>
                <div className="bg-white/10 px-2 py-0.5 rounded">
                  <Input
                    type="number"
                    value={topK}
                    onChange={(e) => setTopK(e.target.value)}
                    className="h-5 w-12 p-0 border-0 bg-transparent text-right text-xs font-mono text-white focus-visible:ring-0"
                  />
                </div>
              </div>
              <Slider
                max={100}
                step={1}
                value={[isNaN(parseInt(topK)) ? 20 : parseInt(topK)]}
                onValueChange={([val]) => setTopK(val.toString())}
                disabled={isStreaming}
                className="[&_.bg-primary]:bg-white [&_.border-primary]:border-white/50 [&_.bg-secondary]:bg-white/10"
              />
            </div>

            {/* MinP */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="mathllm-minp" className="text-text-dim text-xs font-semibold uppercase tracking-wider">MinP</Label>
                <div className="bg-white/10 px-2 py-0.5 rounded">
                  <Input
                    type="number"
                    value={minP}
                    onChange={(e) => setMinP(e.target.value)}
                    className="h-5 w-12 p-0 border-0 bg-transparent text-right text-xs font-mono text-white focus-visible:ring-0"
                  />
                </div>
              </div>
              <Slider
                max={1}
                step={0.01}
                value={[isNaN(parseFloat(minP)) ? 0.00 : parseFloat(minP)]}
                onValueChange={([val]) => setMinP(val.toString())}
                disabled={isStreaming}
                className="[&_.bg-primary]:bg-white [&_.border-primary]:border-white/50 [&_.bg-secondary]:bg-white/10"
              />
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-border-dark space-y-4">
            <div className="text-xs text-text-dim leading-relaxed opacity-60">
              Ramanujan Playground allows you to test the Aryabhatta reasoning capabilities directly.
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-mono text-text-dim/60 uppercase tracking-wider">
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary-orange transition-colors">Docs</a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary-orange transition-colors">GitHub</a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary-orange transition-colors">Twitter</a>
              <Link to="/terms-of-service" className="hover:text-primary-orange transition-colors">Legal</Link>
              <Link to="/privacy" className="hover:text-primary-orange transition-colors">Privacy</Link>
            </div>

            <div className="text-[10px] text-text-dim/40 font-mono">
              © {new Date().getFullYear()} SuperLite.ai
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-background-dark relative">

          <ScrollArea className="flex-1 w-full" ref={messagesEndRef}>
            <div className="flex flex-col min-h-full max-w-4xl mx-auto w-full p-4 pb-0">

              {/* Welcome Screen (Only show if no messages) */}
              {messages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh] text-text-dim animate-in fade-in duration-700 mt-20">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-2xl">
                    <span className="font-serif italic text-3xl text-white/40">Σ</span>
                  </div>
                  <h1 className="text-4xl font-bold tracking-tight font-display text-white mb-4">MathLLM Playground</h1>
                  <p className="text-lg text-center max-w-lg opacity-80 mb-8">
                    Test the vision-to-logic API. Upload math problems or ask questions in LaTeX.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setQuestionLatex("Solve \\int x^2 dx")}>
                      <div className="text-sm font-medium text-white mb-1">Calculus</div>
                      <div className="text-xs text-text-dim">"Solve \int x^2 dx"</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setQuestionLatex("Explain Euler's Identity")}>
                      <div className="text-sm font-medium text-white mb-1">Concepts</div>
                      <div className="text-xs text-text-dim">"Explain Euler's Identity"</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Message List */}
              <div className="flex flex-col gap-6 py-8">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex w-full items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300",
                      msg.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {/* Assistant Avatar */}
                    {msg.role === "assistant" && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-primary-orange/20 border border-primary-orange/30 flex items-center justify-center mt-1">
                        <img src="/favicon.png" alt="AI" className="w-full h-full object-cover" />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={cn(
                        "flex flex-col max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm overflow-hidden",
                        msg.role === "user"
                          ? "bg-[#2A2A2A] text-white rounded-tr-sm border border-white/10"
                          : "bg-white/5 text-gray-100 rounded-tl-sm border border-white/5"
                      )}
                    >
                      {/* User Image Attachment */}
                      {msg.role === "user" && msg.image && (
                        <div className="mb-3 rounded-lg overflow-hidden border border-white/10 bg-black/50">
                          <img src={msg.image} alt="Attachment" className="max-w-full max-h-[300px] object-contain" />
                        </div>
                      )}

                      {/* Content */}
                      <div className={cn(
                        "prose prose-invert max-w-none text-base leading-relaxed w-full",
                        "break-words [overflow-wrap:anywhere]",
                        msg.role === "user" ? "text-white" : "text-gray-100"
                      )}>
                        {msg.role === "user" ? (
                          <div className="whitespace-pre-wrap">{msg.content}</div>
                        ) : (
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm, remarkMath]}
                            rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: "ignore" }]]}
                            components={{
                              pre: ({ children, ...props }) => (
                                <pre
                                  {...props}
                                  className="overflow-x-auto rounded-md border border-border-dark bg-black/40 p-4 my-4"
                                >
                                  {children}
                                </pre>
                              ),
                              code: ({ inline, children, ...props }: any) =>
                                inline ? (
                                  <code {...props} className="rounded bg-white/10 px-1.5 py-0.5 text-sm font-mono text-primary-orange/90 break-all">
                                    {children}
                                  </code>
                                ) : (
                                  <code {...props}>{children}</code>
                                ),
                              p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
                              ul: ({ children }) => <ul className="pl-4 my-4 list-disc marker:text-primary-orange">{children}</ul>,
                              ol: ({ children }) => <ol className="pl-4 my-4 list-decimal marker:text-primary-orange">{children}</ol>,
                            }}
                          >
                            {normalizeLatexInMarkdown(msg.content)}
                          </ReactMarkdown>
                        )}
                      </div>
                    </div>

                    {/* User Avatar */}
                    {msg.role === "user" && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden bg-white/10 flex items-center justify-center mt-1">
                        <User className="h-5 w-5 text-white/50" />
                      </div>
                    )}
                  </div>
                ))}




                {/* Regenerate Button */}
                {!isStreaming && messages.length > 0 && messages[messages.length - 1].role === "assistant" && (
                  <div className="flex justify-center mt-2 w-full animate-in fade-in duration-300">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRegenerate}
                      className="text-xs text-text-dim hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5 h-8 rounded-full px-4 border border-white/5 bg-[#111]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-cw"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /></svg>
                      Regenerate
                    </Button>
                  </div>
                )}

                {/* Scroll Anchor */}
                <div ref={messagesEndRef} className="h-4" />
              </div>
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 bg-background-dark/95 backdrop-blur border-t border-border-dark z-20">
            <div className="max-w-4xl mx-auto relative">

              {/* Input Box */}
              <div className="relative rounded-2xl border border-border-dark bg-[#1A1A1A] focus-within:border-white/20 transition-all shadow-lg flex flex-col p-3 gap-2">

                {/* Image Preview inside Input */}
                {imagePreviewUrl && (
                  <div className="relative group w-fit">
                    <div className="relative overflow-hidden rounded-xl border border-white/10">

                      <img
                        src={imagePreviewUrl}
                        alt="Preview"
                        className="h-14 w-auto object-cover opacity-90 transition-opacity hover:opacity-100 max-w-[160px] max-h-[120px] rounded-lg"
                      />
                    </div>
                    <button
                      onClick={() => setImageFile(null)}
                      className="absolute -top-1.5 -right-1.5 bg-black/50 hover:bg-black/80 text-white rounded-full p-0.5 border border-white/20 transition-all shadow-sm z-10"
                      title="Remove image"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )}

                <Textarea
                  value={questionLatex}
                  onChange={(e) => setQuestionLatex(e.target.value)}
                  onPaste={handlePaste}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (!isStreaming) handleSubmit();
                    }
                  }}
                  autoFocus
                  placeholder="Ask a mathematical question..."
                  className="min-h-[24px] max-h-[200px] w-full bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 !outline-none shadow-none resize-none p-0 text-base caret-primary-orange text-white placeholder:text-gray-500 leading-relaxed custom-scrollbar"
                  disabled={isStreaming}
                />

                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center gap-2">
                    <Input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFilePicked(e.target.files)}
                      disabled={isStreaming}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isStreaming}
                      className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg -ml-2"
                      title="Upload Image"
                    >
                      <ImagePlus className="h-5 w-5" />
                    </Button>
                  </div>

                  <Button
                    size="icon"
                    onClick={() => isStreaming ? stopStreaming() : handleSubmit()}
                    variant={isStreaming ? "default" : "default"}
                    className={cn(
                      "h-8 w-8 rounded-lg transition-all",
                      isStreaming
                        ? "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                        : "bg-white text-black hover:bg-gray-200"
                    )}
                    disabled={!isStreaming && questionLatex.trim().length === 0 && !imageFile}
                  >
                    {isStreaming ? (
                      <Square className="h-4 w-4 fill-current" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="text-center mt-3 text-[10px] text-gray-500 font-mono">
                AI can make mistakes. Please double check important results.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MathLLMPlayground;
