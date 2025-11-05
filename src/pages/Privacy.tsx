import { Separator } from "@/components/ui/separator";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacy = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Privacy Policy");
  }, [logPageView]);

  return (
    <div className="min-h-screen">
      <Header />
      <article className="container mx-auto px-6 py-8 max-w-4xl pt-24">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">
            Last Updated: <time>October 28, 2025</time>
          </p>
        </div>

        <Separator className="mb-8" />

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This Privacy Notice for Superlite.AI ('<strong>we</strong>', '<strong>us</strong>', or '<strong>our</strong>'), describes how and why we might access, collect, store, use, and/or share ('<strong>process</strong>') your personal information when you use our services ('<strong>Services</strong>'), including when you:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Visit our website at <a href="https://www.superlite.ai" className="text-action hover:underline">https://www.superlite.ai</a> or any website of ours that links to this Privacy Notice</li>
              <li>Download and use our mobile application (SuperLite.ai), or any other application of ours that links to this Privacy Notice</li>
              <li>Engage with us in other related ways, including any sales, marketing, or events</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Questions or concerns?</strong> Reading this Privacy Notice will help you understand your privacy rights and choices. We are responsible for making decisions about how your personal information is processed. If you do not agree with our policies and practices, please do not use our Services. If you still have any questions or concerns, please contact us at <a href="mailto:help@superlite.ai" className="text-action hover:underline">help@superlite.ai</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. WHAT INFORMATION DO WE COLLECT?</h2>
            <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Personal information you disclose to us</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We collect personal information that you provide to us.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Sensitive Information.</strong> We do not process sensitive information.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Application Data.</strong> If you use our application(s), we also may collect the following information if you choose to provide us with access or permission:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li><strong>Mobile Device Data.</strong> We automatically collect device information (such as your mobile device ID, model, and manufacturer), operating system, version information and system configuration information, device and application identification numbers, browser type and version, hardware model Internet service provider and/or mobile carrier, and Internet Protocol (IP) address (or proxy server). If you are using our application(s), we may also collect information about the phone network associated with your mobile device, your mobile device's operating system or platform, the type of mobile device you use, your mobile device's unique device ID, and information about the features of our application(s) you accessed.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              This information is primarily needed to maintain the security and operation of our application(s), for troubleshooting, and for our internal analytics and reporting purposes.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              All personal information that you provide to us must be true, complete, and accurate, and you must notify us of any changes to such personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">14. USER CONTENT AND SERVER-SIDE STORAGE</h2>
            <p className="text-muted-foreground leading-relaxed">
              Superlite.ai is designed for local processing. All data and content you create, submit, or upload within the app is processed exclusively on your device. We do not collect, store, or transmit this content to our servers. Content will only leave your device if you use an optional, explicit feature (such as sharing, exporting, or cloud backup) that you voluntarily initiate.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">16. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have questions or comments about this notice, you may contact us:
            </p>
            <div className="space-y-3">
              <p className="text-foreground">
                <strong>Email:</strong> <a href="mailto:help@superlite.ai" className="text-action hover:underline ml-2">help@superlite.ai</a>
              </p>
              <p className="text-foreground">
                <strong>Phone:</strong> <a href="tel:+919030503377" className="text-action hover:underline ml-2">+91-9030503377</a>
              </p>
              <p className="text-foreground">
                <strong>Address:</strong> <span className="text-muted-foreground ml-2">Superlite.AI, Rachenahalli, Bangalore, Karnataka 560077, India</span>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">17. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Based on the applicable laws of your country or state of residence in the US, you may have the right to request access to the personal information we collect from you, details about how we have processed it, correct inaccuracies, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. These rights may be limited in some circumstances by applicable law. To request to review, update, or delete your personal information, please visit: <a href="http://www.superlite.ai/personal-information" className="text-action hover:underline">http://www.superlite.ai/personal-information</a>.
            </p>
          </section>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default Privacy;
