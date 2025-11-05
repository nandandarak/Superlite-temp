import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/use-analytics";
import logo from "@/assets/logo.png";
import ContactDialog from "./ContactDialog";

const Header = () => {
  const { logButtonClick } = useAnalytics();
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  const handleContactUs = () => {
    logButtonClick("Contact Us", "header");
    setContactDialogOpen(true);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="SuperLite.AI Logo" className="h-10 w-10" />
            <h1 className="text-2xl font-bold text-primary">
              SuperLite<span className="text-action">.AI</span>
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a href="/#features" className="text-foreground/80 hover:text-foreground transition-colors">
              Features
            </a>
            <a href="/#use-cases" className="text-foreground/80 hover:text-foreground transition-colors">
              Use Cases
            </a>
            <a href="/privacy" className="text-foreground/80 hover:text-foreground transition-colors">
              Privacy
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button 
              variant="action" 
              size="default"
              onClick={handleContactUs}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
      <ContactDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />
    </header>
  );
};

export default Header;
