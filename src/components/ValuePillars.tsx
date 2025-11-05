import { Shield, Zap, Network, WifiOff } from "lucide-react";
import { Card } from "@/components/ui/card";

const pillars = [
  {
    icon: Shield,
    title: "Private",
    description: "Your data never leaves your device or infrastructure. Complete privacy and data control with zero external dependencies. Full compliance with the strictest regulations without data exposure.",
    highlight: "100% Data Sovereignty"
  },
  {
    icon: Network,
    title: "Scalable",
    description: "Build a fleet of specialized small language models optimized for different use cases. Scale from single devices to enterprise-wide deployments with consistent performance and reliability.",
    highlight: "Fleet Architecture"
  },
  {
    icon: Zap,
    title: "Distributed",
    description: "Deploy AI intelligence at the edge—on devices, in facilities, across networks. Real-time, adaptive intelligence that works where you need it, when you need it.",
    highlight: "Edge Computing"
  },
  {
    icon: WifiOff,
    title: "Offline",
    description: "Complete functionality without network connectivity. Works offline with full AI capabilities, ensuring reliability and availability regardless of internet connection.",
    highlight: "Zero Network Dependency"
  }
];

const ValuePillars = () => {
  return (
    <section id="features" className="py-24 px-6 bg-accent">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="mb-4">Our Core Principles</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering real-time, adaptive intelligence at the edge through our fleet of small language models
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300 bg-card border-border hover:border-action/50"
            >
              <div className="mb-6">
                <div className="w-14 h-14 rounded-lg bg-action/10 flex items-center justify-center">
                  <pillar.icon className="w-7 h-7 text-action" />
                </div>
              </div>
              
              <h3 className="mb-3 text-foreground">{pillar.title}</h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {pillar.description}
              </p>
              
              <div className="pt-4 border-t border-border">
                <span className="text-sm font-semibold text-action">
                  {pillar.highlight}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePillars;
