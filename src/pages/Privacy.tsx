import { Separator } from "@/components/ui/separator";
import AppLayout from "@/components/AppLayout";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

const Privacy = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Privacy Policy");
  }, [logPageView]);

  return (
    <AppLayout>
      <article className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">
            Last Updated: <time>January 15, 2024</time>
          </p>
        </div>

        <Separator className="mb-8" />

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At SuperLite.AI, we understand that your data is your most valuable asset. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our localized AI platform and services.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Data We Collect</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SuperLite.AI is designed with data privacy at its core. Unlike cloud-based AI solutions, our localized infrastructure ensures that your data never leaves your premises.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. How We Use Your Data</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All data processing occurs on your local infrastructure. We employ advanced encryption and security protocols to ensure your information remains protected at all times.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Data Security</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Security is not just a feature—it's the foundation of SuperLite.AI. Our on-premise deployment model ensures complete data sovereignty and eliminates the risks associated with cloud data transmission.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You maintain complete control over your data. As an enterprise client, you have the right to access, modify, or delete your information at any time through your local SuperLite.AI infrastructure.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Compliance</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SuperLite.AI is designed to help you maintain compliance with GDPR, HIPAA, SOC 2, and other regulatory frameworks. Our localized architecture ensures data residency requirements are met.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-muted p-6 rounded-lg">
              <p className="text-foreground font-semibold mb-2">SuperLite.AI Privacy Team</p>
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

export default Privacy;
