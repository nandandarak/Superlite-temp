import { Separator } from "@/components/ui/separator";
import AppLayout from "@/components/AppLayout";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

const TermsOfService = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Terms of Service");
  }, [logPageView]);

  return (
    <AppLayout>
      <article className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">
            Last Updated: <time>January 15, 2024</time>
          </p>
        </div>

        <Separator className="mb-8" />

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              By accessing or using SuperLite.AI's localized AI platform and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. User Responsibilities</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              As a user of SuperLite.AI, you are responsible for maintaining the security of your account credentials and for all activities that occur under your account.
            </p>
            <div className="bg-muted p-6 rounded-lg mb-4">
              <p className="text-foreground font-semibold mb-3">You agree to:</p>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>Provide accurate and complete information during registration</li>
                <li>Maintain the security of your account credentials</li>
                <li>Notify us immediately of any unauthorized access</li>
                <li>Use the service in compliance with all applicable laws and regulations</li>
                <li>Not attempt to circumvent security measures or access restricted areas</li>
              </ol>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Service Description</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SuperLite.AI provides on-premise AI infrastructure designed for enterprise clients who require complete data sovereignty and localized processing capabilities.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Intellectual Property Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All intellectual property rights in SuperLite.AI's platform, including software, documentation, and materials, remain the exclusive property of SuperLite.AI.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Data Ownership and Privacy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You retain all rights to your data processed through SuperLite.AI. Our localized infrastructure ensures that your data remains on your premises and under your complete control.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Service Level Agreement (SLA)</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SuperLite.AI commits to maintaining service availability and performance standards as outlined in your enterprise agreement.
            </p>
            <div className="bg-muted p-6 rounded-lg mb-4">
              <p className="text-foreground font-semibold mb-3">SLA Commitments:</p>
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                <li>99.9% uptime guarantee for on-premise infrastructure</li>
                <li>24/7 enterprise support availability</li>
                <li>Response time commitments based on severity levels</li>
                <li>Regular maintenance windows with advance notice</li>
              </ol>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the maximum extent permitted by law, SuperLite.AI shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Termination</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Either party may terminate the service agreement with written notice as specified in your enterprise contract. Upon termination, you retain all rights to your data.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Modifications to Terms</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SuperLite.AI reserves the right to modify these Terms of Service. We will notify enterprise clients of material changes at least 30 days in advance.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              These Terms of Service shall be governed by and construed in accordance with the laws of the jurisdiction specified in your enterprise agreement.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">11. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions or concerns about these Terms of Service, please contact us:
            </p>
            <div className="bg-muted p-6 rounded-lg">
              <p className="text-foreground font-semibold mb-2">SuperLite.AI Legal Team</p>
              <p className="text-muted-foreground">
                Email: <a href="mailto:help@superlite.ai" className="text-action hover:underline">help@superlite.ai</a>
              </p>
              <p className="text-muted-foreground">
                Phone: <a href="tel:+919030503377" className="text-action hover:underline">+91-9030503377</a>
              </p>
            </div>
          </section>
        </div>
      </article>
    </AppLayout>
  );
};

export default TermsOfService;
