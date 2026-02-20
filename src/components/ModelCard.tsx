import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModelCardProps {
  name: string;
  description: string;
  tags: string[];
  isNew?: boolean;
  isOpen: boolean;
  onToggle: () => void;
  contextWindow: string;
  capabilities: string[];
  pricing: { input: string; cached: string; output: string };
}

const ModelCard = ({
  name,
  description,
  tags,
  isNew = false,
  isOpen,
  onToggle,
  contextWindow,
  capabilities,
  pricing
}: ModelCardProps) => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && cardRef.current) {
      setTimeout(() => {
        cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100); // Small delay to play nicely with layout animation start
    }
  }, [isOpen]);

  return (
    <motion.div
      ref={cardRef}
      layout
      transition={{ layout: { duration: 0.3, type: "spring", stiffness: 300, damping: 30 } }}
    >
      <Card
        onClick={onToggle}
        className={cn(
          "group relative flex flex-col overflow-hidden border-border/50 bg-card/50 transition-all duration-300 cursor-pointer",
          isOpen ? "border-primary-orange/50 shadow-lg shadow-primary-orange/5" : "hover:border-primary-orange/30 hover:bg-card/80"
        )}
      >

        {/* Top Section */}
        <div className="p-6 space-y-4">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <h3 className={cn(
                "text-2xl font-bold tracking-tight transition-colors",
                isOpen ? "text-primary-orange" : "text-white group-hover:text-primary-orange"
              )}>
                {name}
              </h3>
              {isNew && (
                <Badge variant="default" className="bg-primary-orange text-white hover:bg-primary-orange/90">
                  New
                </Badge>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {description}
            </p>

            {/* Tags */}
            <div className="pt-2 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20 transition-colors border-none py-1.5 px-3"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Expand Action Indicator */}
          <div className={cn(
            "pt-2 flex items-center text-sm font-medium text-primary-orange transition-all duration-300",
            isOpen ? "opacity-0 h-0 overflow-hidden" : "opacity-0 transform translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0"
          )}>
            Learn more <ArrowRight className="ml-1 w-4 h-4" />
          </div>
        </div>

        {/* Expanded Section */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="px-6 pb-8 space-y-8">

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    className="bg-primary-orange hover:bg-primary-orange/90 text-white font-semibold flex-1 md:flex-none md:w-48"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/mathllm-playground', { state: { selectedModel: name } });
                    }}
                  >
                    🚀 Open in Playground
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/10 text-white hover:bg-white/5 hover:text-white flex-1 md:flex-none md:w-32"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/mathllm');
                    }}
                  >
                    📚 API reference
                  </Button>
                </div>

                {/* Divider */}
                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink-0 mx-4 text-muted-foreground text-lg font-medium">Model details</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                {/* Capabilities & Info Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                  {/* Context Window */}
                  <div>
                    <div className="text-muted-foreground font-medium mb-2">Context window</div>
                    <div className="text-white font-mono text-xl">{contextWindow}</div>
                  </div>

                  {/* Capabilities */}
                  <div>
                    <div className="text-muted-foreground font-medium mb-2">Supported capabilities</div>
                    <div className="grid grid-cols-1 gap-2">
                      {capabilities.map((cap) => (
                        <div key={cap} className="flex items-center gap-2 text-white/90">
                          <Zap className="w-3.5 h-3.5 text-primary-orange" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pricing Cards Section */}
                <div>
                  <h4 className="text-muted-foreground font-medium mb-4">Pricing</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Input Tokens */}
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-lg p-5 flex flex-col justify-center">
                      <span className="text-xs font-bold text-white uppercase tracking-wider mb-1">Input Tokens</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-primary-orange">{pricing.input}</span>
                        <span className="text-[10px] text-muted-foreground">per million tokens</span>
                      </div>
                    </div>

                    {/* Cached Tokens */}
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-lg p-5 flex flex-col justify-center">
                      <span className="text-xs font-bold text-white uppercase tracking-wider mb-1">Cached Tokens</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-primary-orange">{pricing.cached}</span>
                        <span className="text-[10px] text-muted-foreground">per million tokens</span>
                      </div>
                    </div>

                    {/* Output Tokens */}
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-lg p-5 flex flex-col justify-center">
                      <span className="text-xs font-bold text-white uppercase tracking-wider mb-1">Output Tokens</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-primary-orange">{pricing.output}</span>
                        <span className="text-[10px] text-muted-foreground">per million tokens</span>
                      </div>
                    </div>
                  </div>
                </div>


                {/* Parameter Note */}
                <div>
                  {/* <p className="text-primary-orange/80 font-mono text-xs tracking-wider uppercase bg-primary-orange/5 p-3 rounded border border-primary-orange/10 inline-block">
                    Effective 20 billion parameters.
                  </p> */}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      </Card>
    </motion.div >
  );
};

export default ModelCard;
