import { Shield, Zap, Brain } from "lucide-react";
import { Card } from "@/components/ui/card";

const pillars = [
  {
    icon: Shield,
    title: "Security & Privacy",
    description: "Your data never leaves your system. Complete control, zero external dependencies, full compliance with the strictest regulations.",
    highlight: "100% Data Sovereignty"
  },
  {
    icon: Zap,
    title: "Performance & Efficiency",
    description: "Zero-latency processing with SuperLite architecture. Real-time insights without cloud delays or bandwidth constraints.",
    highlight: "Sub-millisecond Response"
  },
  {
    icon: Brain,
    title: "Personalization",
    description: "Models trained exclusively on your proprietary data. Custom AI that understands your business context and requirements.",
    highlight: "Your Data, Your Intelligence"
  }
];

const ValuePillars = () => {
  return (
    <section className="py-24 px-6 bg-accent">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="mb-4">The Three Pillars of SuperLite.AI</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade AI that stays where it belongs—on your infrastructure
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300 bg-card border-border hover:border-secondary/50"
            >
              <div className="mb-6">
                <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <pillar.icon className="w-7 h-7 text-secondary" />
                </div>
              </div>
              
              <h3 className="mb-3 text-foreground">{pillar.title}</h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {pillar.description}
              </p>
              
              <div className="pt-4 border-t border-border">
                <span className="text-sm font-semibold text-secondary">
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
