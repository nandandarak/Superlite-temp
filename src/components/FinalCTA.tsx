import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";

const FinalCTA = () => {
  const { logButtonClick } = useAnalytics();

  const handleScheduleConsultation = () => {
    logButtonClick("Schedule Consultation", "final-cta");
    alert("Thank you for your interest! A sales representative will contact you shortly to schedule your private consultation.");
  };

  const handleDownloadWhitepaper = () => {
    logButtonClick("Download Whitepaper", "final-cta");
  };

  return (
    <section className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-primary-foreground">
          Ready to Transform Your AI Strategy?
        </h2>
        
        <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join leading enterprises who've already deployed SuperLite.AI to secure their most sensitive operations. 
          Let's discuss how localized AI can revolutionize your infrastructure.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="xl" 
            variant="action"
            onClick={handleScheduleConsultation}
            className="shadow-2xl"
          >
            <Calendar className="mr-2" />
            Schedule a Private Consultation
          </Button>
          
          <Button 
            size="xl" 
            variant="outline"
            className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground"
            onClick={handleDownloadWhitepaper}
          >
            Download Technical Whitepaper
            <ArrowRight className="ml-2" />
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/70">
            Trusted by Fortune 500 companies and government agencies worldwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
