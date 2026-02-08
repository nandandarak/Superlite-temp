import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAnalytics } from "@/hooks/use-analytics";
import { useToast } from "@/hooks/use-toast";
import { getApiBaseUrl, presignAndUploadImage, streamTextFromSseResponse } from "@/lib/api";
import { cn } from "@/lib/utils";
import { ImagePlus, Square, Trash2 } from "lucide-react";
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

const MathLLMPlayground = () => {
  const { toast } = useToast();
  const { logPageView } = useAnalytics();
  const { getIdToken } = useAuth();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const [model, setModel] = useState<"Ramanujan-v1-instruct" | "Ramanujan-v1-thinking">(DEFAULT_MODEL);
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
  const [responseText, setResponseText] = useState("");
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
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      abortControllerRef.current?.abort();
    };
  }, [imagePreviewUrl]);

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

  const handleSubmit = async () => {
    const hasAnyInput = questionLatex.trim().length > 0 || !!imageFile;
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

    setResponseText("");
    setIsStreaming(true);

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
      if (questionLatex.trim().length > 0) {
        content.push({
          type: "text",
          text: questionLatex,
        });
      }

      if (imageFile) {
        const presignResult = await presignAndUploadImage({
          apiBaseUrl,
          idToken,
          file: imageFile,
        });
        content.push({
          type: "image_url",
          image_url: {
            url: presignResult.gcs_uri,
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
          setResponseText((prev) => prev + chunk);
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
        <div className="w-[300px] flex-shrink-0 border-r border-border-dark flex flex-col bg-background-dark p-4 gap-6 overflow-y-auto z-10">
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

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-background-dark relative">
          {/* Response / Placeholder Area */}
          <ScrollArea className="flex-1 w-full">
            <div className="min-h-full flex flex-col p-8 pb-32 max-w-4xl mx-auto w-full">

              {/* Header Text */}
              <div className="mb-12 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-orange" />
                  <span className="text-xs font-mono text-primary-orange uppercase tracking-wider">MATHLLM PLAYGROUND</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight font-display text-white">Test the Vision-to-Logic API</h1>
                <p className="font-mono text-text-dim border-l-2 border-border-dark pl-4 italic">
                  "Paste/upload a math problem image or ask a question directly in LaTeX. <br />
                  Responses stream as they are generated."
                </p>
              </div>

              {/* Output Content */}
              {responseText.trim().length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center min-h-[300px] text-text-dim animate-in fade-in duration-700">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-2xl">
                    <span className="font-serif italic text-3xl text-white/40">Σ</span>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Ready to Calculate</h3>
                  <p className="text-sm text-center max-w-sm opacity-60">
                    Enter a math problem in LaTeX or upload an image to get started with the reasoning engine.
                  </p>
                </div>
              ) : (
                <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <img
                        src="/favicon.png"
                        alt="Superlite.ai"
                        className="w-8 h-8 rounded-full object-contain"
                      />
                    </div>
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-6 shadow-sm backdrop-blur-sm">
                      <div className="prose prose-invert max-w-none w-full">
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
                                <code {...props} className="rounded bg-white/10 px-1.5 py-0.5 text-sm font-mono text-primary-orange/90">
                                  {children}
                                </code>
                              ) : (
                                <code {...props}>{children}</code>
                              ),
                          }}
                        >
                          {normalizeLatexInMarkdown(responseText)}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Bottom Chat Bar */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-dark via-background-dark to-transparent pt-12">
            <div className="max-w-4xl mx-auto relative">
              {/* Image Preview Floating above Input */}
              {imagePreviewUrl && (
                <div className="absolute bottom-full left-0 mb-4 p-2 bg-background-dark border border-border-dark rounded-lg flex items-center gap-3 shadow-xl animate-in fade-in zoom-in-95 duration-200">
                  <img src={imagePreviewUrl} alt="Preview" className="h-16 w-auto rounded border border-white/10" />
                  <div className="flex flex-col gap-1 pr-2">
                    <span className="text-xs text-white font-medium truncate max-w-[150px]">{imageFile?.name}</span>
                    <button
                      onClick={() => setImageFile(null)}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
              )}

              {/* Use native HTML form for submit handling */}
              <div className="relative rounded-2xl border border-border-dark bg-secondary-dark/50 focus-within:border-white/20 transition-all shadow-lg backdrop-blur-sm">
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
                  placeholder="Ask a question (LaTeX supported)..."
                  className="min-h-[60px] max-h-[200px] w-full bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 !outline-none shadow-none resize-none py-4 pl-4 pr-32 text-base caret-white"
                  disabled={isStreaming}
                />

                {/* Input Actions */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <Input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFilePicked(e.target.files)}
                    disabled={isStreaming}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isStreaming}
                    className="p-2 text-text-dim hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    title="Upload Image"
                  >
                    <ImagePlus className="h-5 w-5" />
                  </button>

                  <Button
                    size="icon"
                    onClick={isStreaming ? stopStreaming : handleSubmit}
                    variant={isStreaming ? "destructive" : "default"}
                    className={cn(
                      "h-9 w-9 rounded-lg transition-all",
                      !isStreaming ? "bg-white text-black hover:bg-gray-200" : ""
                    )}
                    disabled={!isStreaming && questionLatex.trim().length === 0 && !imageFile}
                  >
                    {isStreaming ? (
                      <Square className="h-4 w-4 fill-current" />
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                      </svg>
                    )}
                  </Button>
                </div>
              </div>

              <div className="text-center mt-3 text-xs text-text-dim/40 font-mono">
                Aryabhatta-v2 can solve complex math problems.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MathLLMPlayground;
