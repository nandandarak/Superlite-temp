import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Shield, Zap, Brain, Lock } from "lucide-react";
import DataContainmentAnimation from "./DataContainmentAnimation";
import { useAnalytics } from "@/hooks/use-analytics";
import { Card } from "@/components/ui/card";
import ContactDialog from "./ContactDialog";

const Hero = () => {
  const { logButtonClick } = useAnalytics();
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  const handleContactUs = () => {
    logButtonClick("Contact Us", "hero");
    setContactDialogOpen(true);
  };

  const handleLearnMore = () => {
    logButtonClick("Learn More", "hero");
    const element = document.getElementById("features");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const differentiators = [
    { icon: Shield, title: "100% On-Device Processing", desc: "No cloud dependency" },
    { icon: Zap, title: "Zero Subscription Costs", desc: "One-time download" },
    { icon: Brain, title: "Multi-Modal Intelligence", desc: "Text, images, and audio" },
    { icon: Lock, title: "Privacy by Design", desc: "Your conversations never leave your device" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary via-primary/90 to-primary/90">
        <DataContainmentAnimation />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Main Hero Content */}
          <div className="text-center mb-16 pt-6">
            <h1 className="text-primary-foreground mb-6 leading-tight">
              The Edge of <span className="text-action">AI </span>Possibility
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 max-w-3xl mx-auto leading-relaxed">
              Empowering real-time, adaptive intelligence at the edge.
            </p>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Private. Scalable. Distributed. Offline.
            </p>

            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="xl" 
                variant="action"
                onClick={handleRequestDemo}
                className="shadow-2xl"
              >
                Request a Demo
                <ArrowRight className="ml-2" />
              </Button>
              
              <Button 
                size="xl" 
                variant="outline"
                className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground"
                onClick={handleLearnMore}
              >
                Learn More
              </Button>
            </div> */}
          </div>

          {/* Mobile App Showcase - First Product in Fleet */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-primary-foreground/20">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Smartphone className="w-8 h-8 text-action" />
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">
                    SuperLite Mobile Assistant
                  </h2>
                </div>
                <p className="text-lg text-primary-foreground/90 mb-2">
                  Powerful AI that Never Leaves Your Device
                </p>
                <p className="text-sm text-primary-foreground/70">
                  First product in our fleet of small language models for B2B use-cases
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {differentiators.map((item, index) => (
                  <Card key={index} className="p-4 bg-primary-foreground/5 border-primary-foreground/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-action/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-action" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-primary-foreground mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-primary-foreground/70">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="bg-primary-foreground/5 rounded-lg p-6 border border-primary-foreground/10">
                <p className="text-sm text-primary-foreground/80 text-center leading-relaxed">
                  <strong className="text-primary-foreground">Get the power of modern AI assistants with complete privacy, zero ongoing costs, and full offline functionality—all running directly on your device.</strong> 
                </p>
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-primary-foreground/60">
                  Specialized AI Models • Configurable Performance Settings • Real-time Streaming Responses
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          {/* <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-primary-foreground/80">
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-sm uppercase tracking-wider">On-Device</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">$0</div>
              <div className="text-sm uppercase tracking-wider">Subscription Costs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">Offline</div>
              <div className="text-sm uppercase tracking-wider">Fully Functional</div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      
      <ContactDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />
    </section>
  );
};

export default Hero;
