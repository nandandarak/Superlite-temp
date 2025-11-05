import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="SuperLite.AI Logo" className="h-8 w-8" />
              <h3 className="text-2xl font-bold text-foreground">
                SuperLite<span className="text-action">.AI</span>
              </h3>
            </div>
            <p className="text-sm leading-relaxed mb-2">
              Empowering real-time, adaptive intelligence at the edge.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Private. Scalable. Distributed. Offline.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground mt-2">
              The Edge of AI Possibility
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/privacy" className="hover:text-action transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-of-service" className="hover:text-action transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:help@superlite.ai" className="hover:text-action transition-colors">
                  help@superlite.ai
                </a>
              </li>
              <li>
                <a href="tel:+919030503377" className="hover:text-action transition-colors">
                  +91-9030503377
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm">
          <p>&copy; {currentYear} SuperLite.AI. All rights reserved.</p>
          <p className="mt-2 text-xs text-muted-foreground">
            Building a fleet of small language models for B2B use-cases. Making every machine smarter with edge AI.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
