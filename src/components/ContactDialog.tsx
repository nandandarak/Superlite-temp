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
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Contact Us</DialogTitle>
          <DialogDescription>
            Get in touch with us to learn more about our fleet of small language models and edge AI solutions.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-accent">
            <div className="w-12 h-12 rounded-lg bg-action/10 flex items-center justify-center">
              <Mail className="w-6 h-6 text-action" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <a 
                href="mailto:help@superlite.ai" 
                className="text-foreground hover:text-action transition-colors font-semibold"
              >
                help@superlite.ai
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-accent">
            <div className="w-12 h-12 rounded-lg bg-action/10 flex items-center justify-center">
              <Phone className="w-6 h-6 text-action" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <a 
                href="tel:+919030503377" 
                className="text-foreground hover:text-action transition-colors font-semibold"
              >
                +91-9030503377
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              We're here to help you build your fleet of edge AI models. Reach out anytime!
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;

