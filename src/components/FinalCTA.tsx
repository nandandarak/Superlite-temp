import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";
import ContactDialog from "./ContactDialog";

const FinalCTA = () => {
  const { logButtonClick } = useAnalytics();
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  const handleContactUs = () => {
    logButtonClick("Contact Us", "final-cta");
    setContactDialogOpen(true);
  };

  const handleDownloadWhitepaper = () => {
    logButtonClick("Download Whitepaper", "final-cta");
  };

  return (
    <section className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-primary-foreground">
          Ready to Build Your Fleet of Edge AI Models?
        </h2>
        
        <p className="text-xl text-primary-foreground/90 mb-6 max-w-2xl mx-auto leading-relaxed">
          Make every machine smarter by giving it a brain that's independent of network connectivity and works offline. 
          Join us in revolutionizing B2B AI with our fleet of small language models.
        </p>

        <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          From mobile assistants to enterprise deployments, our edge AI solutions are private, scalable, distributed, and fully functional offline.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="xl" 
            variant="action"
            onClick={handleContactUs}
            className="shadow-2xl"
          >
            Contact Us
          </Button>
          
          <Button 
            size="xl" 
            variant="outline"
            className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground"
            onClick={handleDownloadWhitepaper}
          >
            Learn About Our Fleet
            <ArrowRight className="ml-2" />
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/70">
            Empowering businesses with edge AI that works offline, privately, and at scale
          </p>
        </div>
      </div>
      
      <ContactDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />
    </section>
  );
};

export default FinalCTA;
