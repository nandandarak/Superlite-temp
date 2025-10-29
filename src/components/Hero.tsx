import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import DataContainmentAnimation from "./DataContainmentAnimation";
import { useAnalytics } from "@/hooks/use-analytics";

const Hero = () => {
  const { logButtonClick } = useAnalytics();

  const handleRequestDemo = () => {
    logButtonClick("Request a Demo", "hero");
    alert("Thank you for your interest! A sales representative will contact you shortly.");
  };

  const handleLearnMore = () => {
    logButtonClick("Learn More", "hero");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        <DataContainmentAnimation />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-primary-foreground mb-6 leading-tight">
            Private, Localized, <span className="text-secondary">SuperLite</span> AI
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Zero-latency, private AI for your enterprise infrastructure. 
            Your data never leaves your system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-primary-foreground/80">
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-sm uppercase tracking-wider">Data Privacy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">&lt;1ms</div>
              <div className="text-sm uppercase tracking-wider">Latency</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">On-Device</div>
              <div className="text-sm uppercase tracking-wider">Processing</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
