import { Card } from "@/components/ui/card";
import { Building2, Factory, Cpu, Server } from "lucide-react";

const useCases = [
  {
    icon: Building2,
    title: "Edge Computing & IoT Devices",
    description: "Deploy specialized small language models directly on IoT devices, sensors, and edge computing infrastructure. Process data locally in real-time without cloud dependencies, ensuring low latency and complete privacy for sensitive operations.",
    industries: ["IoT", "Edge Computing", "Smart Devices"]
  },
  {
    icon: Cpu,
    title: "Offline-First Applications",
    description: "Build applications that work seamlessly offline with full AI capabilities. Perfect for remote locations, field operations, and environments with unreliable connectivity. Our fleet of models ensures your AI-powered features never depend on network availability.",
    industries: ["Field Operations", "Remote Work", "Mobile Apps"]
  },
  {
    icon: Factory,
    title: "Industrial Automation & Manufacturing",
    description: "Integrate AI intelligence directly into manufacturing equipment and industrial systems. Real-time quality control, predictive maintenance, and process optimization—all running on-device without exposing sensitive operational data.",
    industries: ["Manufacturing", "Automation", "Industrial IoT"]
  },
  {
    icon: Server,
    title: "Enterprise Fleet Deployment",
    description: "Deploy a fleet of specialized models across your organization—from mobile devices to servers. Each model optimized for specific tasks and use cases, all maintaining complete privacy and working offline. Scale your AI capabilities without scaling cloud costs.",
    industries: ["Enterprise", "B2B Software", "SaaS Platforms"]
  }
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-24 px-6 bg-gradient-to-b from-accent to-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="mb-4">B2B Use Cases for Our Fleet</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering businesses with edge AI that works offline, privately, and at scale
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => (
            <Card 
              key={index}
              className="p-8 bg-card border-border hover:border-action/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-action/10 flex items-center justify-center flex-shrink-0">
                  <useCase.icon className="w-6 h-6 text-action" />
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
