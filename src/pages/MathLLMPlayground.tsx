import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAnalytics } from "@/hooks/use-analytics";
import { useToast } from "@/hooks/use-toast";
import { getApiBaseUrl, streamTextFromSseResponse } from "@/lib/api";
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
  const [questionLatex, setQuestionLatex] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [responseText, setResponseText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const apiBaseUrl = useMemo(() => getApiBaseUrl(), []);

  const imagePreviewUrl = useMemo(() => {
    if (!imageFile) return null;
    return URL.createObjectURL(imageFile);
  }, [imageFile]);

  useEffect(() => {
    let cancelled = false;

    if (!imageFile) {
      setImageDataUrl(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (cancelled) return;
      const result = reader.result;
      setImageDataUrl(typeof result === "string" ? result : null);
    };
    reader.onerror = () => {
      if (cancelled) return;
      setImageDataUrl(null);
    };

    reader.readAsDataURL(imageFile);

    return () => {
      cancelled = true;
    };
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

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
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

      const content: Array<Record<string, unknown>> = [];
      if (questionLatex.trim().length > 0) {
        content.push({
          type: "text",
          text: questionLatex,
        });
      }

      if (imageFile && imageDataUrl) {
        content.push({
          type: "image_url",
          image_url: {
            url: imageDataUrl,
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
    <div className="min-h-screen flex flex-col bg-background-dark text-white">
      <Header />
      <main className="flex-1">
        <div className="border-b border-border-dark">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-primary-orange" />
              <span className="text-xs font-mono text-text-dim uppercase tracking-wider">MathLLM Playground</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight font-display">Test the Vision-to-Logic API</h1>
            <p className="text-text-dim font-mono max-w-3xl leading-relaxed">
              Paste/upload a math problem image or ask a question directly in LaTeX. Responses stream as they are generated.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-transparent border-border-dark rounded-lg">
              <CardHeader>
                <CardTitle className="text-white">Input</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mathllm-model" className="text-white">Model</Label>
                <Select value={model} onValueChange={(val) => setModel(val as "Ramanujan-v1-instruct" | "Ramanujan-v1-thinking")} disabled={isStreaming}>
                  <SelectTrigger
                    className="bg-background-dark border-border-dark text-white font-mono"
                  >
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

              <div className="space-y-2">
                <Label htmlFor="mathllm-system" className="text-white">System prompt</Label>
                <Textarea
                  id="mathllm-system"
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                  className="min-h-[100px] font-mono bg-background-dark border-border-dark text-white"
                  disabled={isStreaming}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mathllm-temp" className="text-white">Temperature</Label>
                <Input
                  id="mathllm-temp"
                  type="number"
                  min={0}
                  max={1}
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  placeholder="0.7"
                  disabled={isStreaming}
                  className="bg-background-dark border-border-dark text-white font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mathllm-question" className="text-white">Question (LaTeX)</Label>
                <Textarea
                  id="mathllm-question"
                  value={questionLatex}
                  onChange={(e) => setQuestionLatex(e.target.value)}
                  placeholder={"e.g. \\int_0^1 x^2 \\; dx"}
                  className="min-h-[140px] font-mono bg-background-dark border-border-dark text-white"
                  disabled={isStreaming}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <Label className="text-white">Image (paste, drop, or upload)</Label>
                  <div className="flex items-center gap-2">
                    {imageFile && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setImageFile(null)}
                        disabled={isStreaming}
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </Button>
                    )}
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
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isStreaming}
                      className="border-border-dark bg-transparent text-white hover:bg-background-dark"
                    >
                      <ImagePlus className="h-4 w-4" />
                      Upload
                    </Button>
                  </div>
                </div>

                <div
                  className={cn(
                    "rounded-lg border border-dashed border-border-dark bg-background-dark/40 p-4 transition-colors",
                    "hover:bg-background-dark/70",
                  )}
                  onPaste={handlePaste}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={handleDrop}
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {!imagePreviewUrl ? (
                    <div className="text-sm text-text-dim font-mono">
                      Click to upload, paste an image from clipboard, or drag-and-drop.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <img
                        src={imagePreviewUrl}
                        alt={imageFile?.name || "Uploaded"}
                        className="max-h-64 w-auto rounded-md border border-border"
                      />
                      <div className="text-xs text-text-dim font-mono truncate">{imageFile?.name}</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button type="button" variant="action" onClick={handleSubmit} disabled={isStreaming}>
                  Run
                </Button>

                <Button type="button" variant="outline" onClick={stopStreaming} disabled={!isStreaming}>
                  <Square className="h-4 w-4" />
                  Stop
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setResponseText("")}
                  disabled={isStreaming || responseText.length === 0}
                >
                  Clear output
                </Button>
              </div>
              </CardContent>
            </Card>

            <Card className="bg-transparent border-border-dark rounded-lg">
              <CardHeader>
                <CardTitle className="text-white">Output</CardTitle>
                <CardDescription className="text-text-dim font-mono">
                  {isStreaming ? "Streaming response…" : "Model response"}
                </CardDescription>
              </CardHeader>
              <CardContent>
              <ScrollArea className="h-[520px] rounded-md border border-border-dark bg-background-dark">
                <div className="p-4">
                  {responseText.trim().length === 0 ? (
                    <div className="text-sm text-text-dim font-mono">
                      The streamed response will appear here.
                    </div>
                  ) : (
                    <div className="prose prose-invert max-w-none">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm, remarkMath]}
                        rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: "ignore" }]]}
                        components={{
                          pre: ({ children, ...props }) => (
                            <pre
                              {...props}
                              className="overflow-x-auto rounded-md border border-border-dark bg-black/40 p-3"
                            >
                              {children}
                            </pre>
                          ),
                          code: ({ inline, children, ...props }: any) =>
                            inline ? (
                              <code {...props} className="rounded bg-black/40 px-1 py-0.5">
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
                  )}
                </div>
              </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MathLLMPlayground;
