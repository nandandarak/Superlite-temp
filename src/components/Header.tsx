import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/use-analytics";
import logo from "@/assets/logo.png";

const Header = () => {
  const { logButtonClick } = useAnalytics();

  const handleRequestDemo = () => {
    logButtonClick("Request Demo", "header");
    alert("Thank you for your interest! A sales representative will contact you shortly.");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="SuperLite.AI Logo" className="h-10 w-10" />
            <h1 className="text-2xl font-bold text-primary">
              SuperLite<span className="text-action">.AI</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#use-cases" className="text-foreground/80 hover:text-foreground transition-colors">
              Use Cases
            </a>
            <a href="#security" className="text-foreground/80 hover:text-foreground transition-colors">
              Security
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button 
              variant="action" 
              size="default"
              onClick={handleRequestDemo}
            >
              Request Demo
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
