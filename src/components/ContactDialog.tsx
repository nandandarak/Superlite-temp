import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Mail, Phone } from "lucide-react";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ContactDialog = ({ open, onOpenChange }: ContactDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-background-dark border-border-dark">
        <DialogHeader>
          <DialogTitle className="text-white font-display">Contact Us</DialogTitle>
          <DialogDescription className="text-text-dim">
            Get in touch with us to learn more about our fleet of small language models and edge AI solutions.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-surface-dark border border-border-dark">
            <div className="w-12 h-12 rounded-lg bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20">
              <Mail className="w-6 h-6 text-primary-orange" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-dim">Email</p>
              <a 
                href="mailto:help@superlite.ai" 
                className="text-white hover:text-primary-orange transition-colors font-semibold"
              >
                help@superlite.ai
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-surface-dark border border-border-dark">
            <div className="w-12 h-12 rounded-lg bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20">
              <Phone className="w-6 h-6 text-primary-orange" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-dim">Phone</p>
              <a 
                href="tel:+919030503377" 
                className="text-white hover:text-primary-orange transition-colors font-semibold"
              >
                +91-9030503377
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-border-dark">
            <p className="text-sm text-text-dim text-center">
              We're here to help you build your fleet of edge AI models. Reach out anytime!
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;

