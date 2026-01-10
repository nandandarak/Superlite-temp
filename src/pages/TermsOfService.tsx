import { Separator } from "@/components/ui/separator";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Terms of Service");
  }, [logPageView]);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark">
      <Header />
      <main className="flex-1">
        <article className="container mx-auto px-6 py-8 max-w-4xl pt-24">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-4 font-display">Terms of Service</h1>
            <p className="text-text-dim">
              Last Updated: <time>October 28, 2025</time>
            </p>
          </div>

          <Separator className="mb-8 border-border-dark" />

          <div className="max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">1. Acceptance of Terms</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              By accessing or using SuperLite.AI's services, including our website at <a href="https://www.superlite.ai" className="text-primary-orange hover:underline">https://www.superlite.ai</a>, our mobile application (SuperLite.ai), or any other application or service of ours that links to these Terms of Service, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
            <p className="text-text-dim leading-relaxed">
              These Terms of Service constitute a legally binding agreement between you and Superlite.AI. Please read these terms carefully before using our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">2. Description of Service</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              SuperLite.AI provides a fleet of small language models designed for B2B use-cases. Our services include edge AI solutions that enable real-time, adaptive intelligence at the edge. Our first product, SuperLite Mobile Assistant, demonstrates how modern AI assistants can run entirely on-device with complete privacy, zero subscription costs, and full offline functionality.
            </p>
            <p className="text-text-dim leading-relaxed">
              Our services are designed for local processing. All data and content you create, submit, or upload within our applications is processed exclusively on your device. We do not collect, store, or transmit this content to our servers. Content will only leave your device if you use an optional, explicit feature (such as sharing, exporting, or cloud backup) that you voluntarily initiate.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">3. User Responsibilities</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              As a user of SuperLite.AI, you are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-text-dim mb-4 ml-4">
              <li>Providing accurate and complete information when required</li>
              <li>Maintaining the security of your device and any credentials</li>
              <li>Using the service in compliance with all applicable laws and regulations</li>
              <li>Not attempting to circumvent security measures or access restricted areas</li>
              <li>Not using the service for any illegal or unauthorized purpose</li>
              <li>Respecting intellectual property rights and not infringing on the rights of others</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">4. Intellectual Property Rights</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              All intellectual property rights in SuperLite.AI's platform, including software, documentation, materials, trademarks, logos, and content, remain the exclusive property of Superlite.AI. You may not copy, modify, distribute, sell, or lease any part of our services or included software, nor may you reverse engineer or attempt to extract the source code of that software.
            </p>
            <p className="text-text-dim leading-relaxed">
              You retain all rights to your data and content. By using our services, you grant us a limited license to use such content solely for the purpose of providing and improving our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">5. Data Ownership and Privacy</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              You retain all rights to your data processed through SuperLite.AI. Our services are designed for local processing, ensuring that your data remains on your device and under your complete control. We do not collect, store, or transmit your content to our servers unless you explicitly choose to use optional features that require data transmission.
            </p>
            <p className="text-text-dim leading-relaxed">
              For more information about how we handle your personal information, please review our <a href="/privacy" className="text-primary-orange hover:underline">Privacy Policy</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">6. Limitation of Liability</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              To the maximum extent permitted by law, SuperLite.AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your use of our services.
            </p>
            <p className="text-text-dim leading-relaxed">
              Our services are provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">7. Device Risk and Liability Disclaimer</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              SuperLite.ai and all it's associated applications are provided on an "AS IS" and "AS AVAILABLE" basis.
            </p>
            <p className="text-text-dim leading-relaxed mb-4">
              <strong>You use this application entirely at your own risk.</strong> In no event shall SuperLite.ai, its developers, contributors, or affiliates be liable for any damage to your device, including but not limited to: hardware damage, software corruption, data loss, battery degradation, overheating, storage issues, performance degradation, or any other device-related issues that may arise from using this application.
            </p>
            <p className="text-text-dim leading-relaxed mb-4">
              By using SuperLite.ai, you acknowledge that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-text-dim mb-4 ml-4">
              <li>AI model inference may consume significant device resources (CPU, RAM, storage, battery)</li>
              <li>You are solely responsible for any consequences of using this application</li>
              <li>SuperLite.ai makes no warranties regarding device compatibility or safety</li>
              <li><strong>Use of this application is entirely voluntary and at your own discretion</strong></li>
            </ul>
            <p className="text-text-dim leading-relaxed">
              If you do not agree to assume these risks, do not use this application.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">8. Termination</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              You may stop using our services at any time. We may terminate or suspend your access to our services immediately, without prior notice or liability, for any reason, including without limitation if you breach these Terms of Service.
            </p>
            <p className="text-text-dim leading-relaxed">
              Upon termination, your right to use the services will cease immediately. All provisions of these Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">9. Modifications to Terms</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              SuperLite.AI reserves the right to modify these Terms of Service at any time. We will notify users of material changes by updating the "Last Updated" date at the top of this page. Your continued use of our services after such modifications constitutes your acceptance of the modified terms.
            </p>
            <p className="text-text-dim leading-relaxed">
              We encourage you to review these Terms of Service periodically to stay informed about our terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">10. Governing Law</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              These Terms of Service shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
            </p>
            <p className="text-text-dim leading-relaxed">
              Any disputes arising out of or relating to these Terms of Service or our services shall be subject to the exclusive jurisdiction of the courts located in Bangalore, Karnataka, India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 font-display">11. Contact Information</h2>
            <p className="text-text-dim leading-relaxed mb-4">
              If you have any questions or concerns about these Terms of Service, please contact us:
            </p>
            <div className="space-y-3">
              <p className="text-foreground">
                <strong>Email:</strong> <a href="mailto:help@superlite.ai" className="text-primary-orange hover:underline ml-2">help@superlite.ai</a>
              </p>
              <p className="text-white">
                <strong>Phone:</strong> <a href="tel:+919030503377" className="text-primary-orange hover:underline ml-2">+91-9030503377</a>
              </p>
              <p className="text-foreground">
                <strong>Address:</strong> <span className="text-muted-foreground ml-2">SuperLite.AI, Rachenahalli, Bangalore, Karnataka 560077, India</span>
              </p>
            </div>
          </section>
        </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;
