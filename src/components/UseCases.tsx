import { Card } from "@/components/ui/card";
import { Building2, HeartPulse, Factory, Scale } from "lucide-react";

const useCases = [
  {
    icon: Building2,
    title: "Financial Services & Compliance",
    description: "Real-time fraud detection, KYC verification, and regulatory compliance analysis—all within your secure infrastructure. Meet SOC 2, PCI DSS, and regional banking requirements without data exposure.",
    industries: ["Banking", "Insurance", "FinTech"]
  },
  {
    icon: HeartPulse,
    title: "Healthcare Data Analysis",
    description: "HIPAA-compliant patient data analysis, diagnostic support, and medical imaging interpretation. Protected health information never leaves your environment.",
    industries: ["Hospitals", "Research", "Telehealth"]
  },
  {
    icon: Factory,
    title: "Industrial IoT & Manufacturing",
    description: "Predictive maintenance, quality control, and supply chain optimization with edge AI. Process sensitive operational data locally for instant decision-making.",
    industries: ["Manufacturing", "Energy", "Logistics"]
  },
  {
    icon: Scale,
    title: "Legal & Contract Intelligence",
    description: "Document review, contract analysis, and e-discovery with complete confidentiality. Attorney-client privilege maintained through localized processing.",
    industries: ["Law Firms", "Corporate Legal", "Government"]
  }
];

const UseCases = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-accent to-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="mb-4">Enterprise Use Cases</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proven solutions for the most demanding security and performance requirements
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => (
            <Card 
              key={index}
              className="p-8 bg-card border-border hover:border-secondary/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <useCase.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {useCase.title}
                  </h3>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {useCase.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {useCase.industries.map((industry, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-accent text-sm text-foreground rounded-full border border-border"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
