import { Separator } from "@/components/ui/separator";
import AppLayout from "@/components/AppLayout";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import { ArrowRight, Smartphone, Settings, Trash2, ShieldCheck, CheckCircle2 } from "lucide-react";

const DeleteAccount = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Delete Account Guide");
  }, [logPageView]);

  const steps = [
    {
      icon: Smartphone,
      label: "App",
      description: "Open the SuperLite.AI mobile application"
    },
    {
      icon: Settings,
      label: "Settings",
      description: "Navigate to Settings from the main menu"
    },
    {
      icon: Trash2,
      label: "Delete Account",
      description: "Select 'Delete Account' option"
    },
    {
      icon: ShieldCheck,
      label: "Reauthenticate to confirm",
      description: "Verify your identity for security"
    },
    {
      icon: CheckCircle2,
      label: "DELETE Confirmed",
      description: "Your account deletion is complete"
    }
  ];

  return (
    <AppLayout>
      <article className="container mx-auto px-6 py-8 max-w-4xl bg-background-dark">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 font-display">Delete Account Guide</h1>
          <p className="text-text-dim">
            Follow these steps to securely delete your account from the SuperLite.AI mobile application
          </p>
        </div>

        <Separator className="mb-8 border-border-dark" />

        <div className="space-y-8">
          <section className="bg-surface-dark p-6 rounded-lg border-2 border-border-dark">
            <h2 className="text-2xl font-semibold text-white mb-6 font-display">Account Deletion Process</h2>
            <p className="text-white mb-8 leading-relaxed">
              We take account security seriously. To ensure your data protection, account deletion requires authentication and confirmation through our mobile application.
            </p>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-orange/10 flex items-center justify-center border border-primary-orange/20">
                      <step.icon className="w-6 h-6 text-primary-orange" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1 font-display">
                        {step.label}
                      </h3>
                      <p className="text-text-dim">
                        {step.description}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <ArrowRight className="w-5 h-5 text-primary-orange mt-3 flex-shrink-0" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="ml-6 mt-4 mb-2 h-8 border-l-2 border-dashed border-border-dark" />
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-dark/50 p-6 rounded-lg border-2 border-border-dark">
            <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2 font-display">
              <ShieldCheck className="w-5 h-5 text-primary-orange" />
              Important Information
            </h3>
            <ul className="space-y-2 text-white">
              <li className="flex items-start gap-2">
                <span className="text-primary-orange mt-1">•</span>
                <span>Account deletion is permanent and cannot be undone</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-orange mt-1">•</span>
                <span>All your data will be permanently removed from our systems</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-orange mt-1">•</span>
                <span>You will lose access to all services and features</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary-orange mt-1">•</span>
                <span>This action requires reauthentication for security purposes</span>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4 font-display">Need Help?</h3>
            <p className="text-text-dim leading-relaxed mb-4">
              If you're experiencing issues with the deletion process or have questions about data retention, please contact our support team before proceeding.
            </p>
            <div className="bg-surface-dark p-6 rounded-lg border border-border-dark">
              <p className="text-white font-semibold mb-2 font-display">SuperLite.AI Support Team</p>
              <p className="text-text-dim">Email: <a href="mailto:support@superlite.ai" className="text-primary-orange hover:underline">support@superlite.ai</a></p>
              <p className="text-text-dim">Phone: <a href="tel:+919030503377" className="text-primary-orange hover:underline">+91-9030503377</a></p>
            </div>
          </section>
        </div>
      </article>
    </AppLayout>
  );
};

export default DeleteAccount;
