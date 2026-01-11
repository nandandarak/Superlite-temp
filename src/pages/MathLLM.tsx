import { useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Code, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAnalytics } from "@/hooks/use-analytics";

// Example Output Component
const ExampleOutput: React.FC = () => {
  const exampleOutput = `// Mathematical Solution

Problem: ∫(x² + 2x + 1)dx

Step 1: Identify the integral
∫(x² + 2x + 1)dx

Step 2: Apply power rule to each term
∫x²dx + ∫2xdx + ∫1dx

Step 3: Integrate each term
= (x³/3) + (2x²/2) + x + C

Step 4: Simplify
= (x³/3) + x² + x + C

Final Answer: (x³/3) + x² + x + C

Verification: d/dx[(x³/3) + x² + x + C] = x² + 2x + 1 ✓`;

  return (
    <div className="bg-background-dark border border-border-dark p-6 font-mono text-sm rounded-lg min-h-[400px]">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border-dark">
        <Terminal className="w-4 h-4 text-primary-orange" />
        <span className="text-text-dim text-xs">EXAMPLE OUTPUT</span>
      </div>
      <div className="text-white/90 whitespace-pre-wrap leading-relaxed">
        {exampleOutput}
      </div>
    </div>
  );
};

// API Documentation Component
const APIDocumentation: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-mono text-white mb-2 uppercase tracking-wider">ENDPOINT</h3>
        <code className="block bg-background-dark border border-border-dark p-4 text-xs font-mono text-primary-orange">
          POST https://api.superlite.ai/v1/mathllm/solve
        </code>
      </div>

      <div>
        <h3 className="text-sm font-mono text-white mb-2 uppercase tracking-wider">AUTHENTICATION</h3>
        <code className="block bg-background-dark border border-border-dark p-4 text-xs font-mono text-text-dim">
          Authorization: Bearer YOUR_API_KEY
        </code>
      </div>

      <div>
        <h3 className="text-sm font-mono text-white mb-2 uppercase tracking-wider">EXAMPLE REQUEST</h3>
        <code className="block bg-background-dark border border-border-dark p-4 text-xs font-mono text-text-dim overflow-x-auto">
{`curl -X POST https://api.superlite.ai/v1/mathllm/solve \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "image=@problem.png" \\
  -F "format=latex"`}
        </code>
      </div>
    </div>
  );
};

// Main MathLLM Product Page Component
const MathLLM = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("MathLLM Playground");
  }, [logPageView]);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark text-white">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="border-b border-border-dark">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-primary-orange" />
                <span className="text-xs font-mono text-text-dim uppercase tracking-wider">
                  MathLLM Workstation
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight font-display">
                Vision-to-Logic API
              </h1>
              <p className="text-lg text-text-dim max-w-2xl font-mono leading-relaxed">
                Decompose visual mathematical problems into step-by-step reasoning.
              </p>
              <div className="flex flex-wrap gap-4 pt-8">
                <a
                  href="/mathllm-playground"
                  className="flex items-center justify-center rounded-lg h-12 px-6 bg-transparent border border-border-dark text-white text-sm font-bold uppercase tracking-wider hover:border-primary-orange hover:text-primary-orange transition-colors duration-150 group"
                >
                  <span className="mr-2">Open Playground</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Main Playground */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Documentation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <Card className="bg-transparent border-border-dark rounded-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Code className="w-4 h-4 text-primary-orange" />
                    <h2 className="text-sm font-mono uppercase tracking-wider text-white">API Reference</h2>
                  </div>
                  <APIDocumentation />
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Panel - Example Output */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <ExampleOutput />
            </motion.div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-6 py-16 border-t border-border-dark">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                title: "On-Device Processing",
                description: "Zero external dependencies. Complete data sovereignty.",
              },
              {
                title: "Step-by-Step Logic",
                description: "Transparent reasoning. Verifiable mathematical proofs.",
              },
              {
                title: "LaTeX Output",
                description: "Production-ready formatting. Direct integration.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-border-dark p-6"
              >
                <div className="w-1 h-8 bg-primary-orange mb-4" />
                <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-white">{feature.title}</h3>
                <p className="text-xs text-text-dim font-mono leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Pricing Section */}
        <div className="max-w-7xl mx-auto px-6 py-16 border-t border-border-dark">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-primary-orange" />
              <h2 className="text-3xl font-bold font-display">Pricing</h2>
            </div>
            <p className="text-text-dim font-mono">
              Transparent, simple pricing. Pay only for what you use.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-transparent border-border-dark">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      label: "Input Tokens",
                      price: "$0.7",
                      unit: "per million tokens",
                    },
                    {
                      label: "Cached Tokens",
                      price: "$0.3",
                      unit: "per million tokens",
                    },
                    {
                      label: "Output Tokens",
                      price: "$0.7",
                      unit: "per million tokens",
                    },
                  ].map((item, index) => (
                    <div key={index} className="border border-border-dark p-6">
                      <div className="mb-4">
                        <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-white">
                          {item.label}
                        </h3>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-bold text-primary-orange font-display">
                            {item.price}
                          </span>
                          <span className="text-xs text-text-dim font-mono">
                            {item.unit}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MathLLM;

