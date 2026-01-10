import { useEffect } from "react";
import { motion } from "framer-motion";
import { Smartphone, Shield, MessageSquare, FileText, Mic, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAnalytics } from "@/hooks/use-analytics";

// Main Phoebe Product Page Component
const Phoebe = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Phoebe by SuperLite.ai");
  }, [logPageView]);

  const features = [
    {
      icon: Shield,
      title: "Complete Data Sovereignty",
      description: "On-device AI model inference ensures your conversations never leave your device. Zero external dependencies, maximum privacy.",
    },
    {
      icon: MessageSquare,
      title: "Personal AI Companion",
      description: "Your trusted friend for everyday challenges. Get smart answers, explanations, and assistance whenever you need it.",
    },
    {
      icon: Smartphone,
      title: "Cross-Platform Mobile App",
      description: "Available on Android and iOS. Modern Material Design 3 UI with seamless, intuitive user experience.",
    },
    {
      icon: FileText,
      title: "RAG Document Chat",
      description: "Coming soon: Chat with your documents using Retrieval-Augmented Generation. Ask questions about your files and get instant answers.",
    },
    {
      icon: Mic,
      title: "AI Voice Chat",
      description: "Coming soon: Natural voice conversations with your AI assistant. Speak naturally and get spoken responses.",
    },
    {
      icon: Cpu,
      title: "Multi-Model Support",
      description: "Multiple AI models available. Choose the right model for your needs, with support for different task types and capabilities.",
    },
  ];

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
                  On-Device Personal Assistant
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight font-display">
                Phoebe by SuperLite.ai
              </h1>
              <p className="text-lg text-text-dim max-w-2xl font-mono leading-relaxed">
                Your intelligent, private AI companion that runs entirely on your device. Get help with everyday challenges, chat with your documents, and have natural conversations—all while keeping your data completely private.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-transparent border-border-dark rounded-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 font-display">Why Phoebe?</h2>
                <p className="text-text-dim font-mono leading-relaxed mb-6">
                  Phoebe is a state-of-the-art AI companion designed to help you tackle everyday challenges and be your trusted friend. Built with privacy at its core, Phoebe processes all conversations locally on your device, ensuring complete data sovereignty and zero external dependencies.
                </p>
                <p className="text-text-dim font-mono leading-relaxed">
                  Whether you need help with homework, want to brainstorm ideas, or simply need a smart conversation partner, Phoebe is there for you. With support for multiple AI models, you can choose the perfect assistant for your specific needs. And with upcoming features like RAG document chat and AI voice conversations, Phoebe continues to evolve to meet your needs.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-6 py-16 border-t border-border-dark">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 font-display">Key Features</h2>
            <p className="text-text-dim font-mono">
              Everything you need in a personal AI assistant, all running on your device.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="border border-border-dark p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary-orange/10 flex items-center justify-center rounded border border-primary-orange/20">
                      <IconComponent className="w-5 h-5 text-primary-orange" />
                    </div>
                    <h3 className="text-sm font-mono uppercase tracking-wider text-white">{feature.title}</h3>
                  </div>
                  <p className="text-xs text-text-dim font-mono leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Phoebe;

