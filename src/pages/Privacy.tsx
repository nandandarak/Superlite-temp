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
              This Privacy Notice for Superlite.AI ("<strong>we</strong>", "<strong>us</strong>", or "<strong>our</strong>"), describes how and why we might access, collect, store, use, and/or share ("<strong>process</strong>") your personal information when you use our services ("<strong>Services</strong>"), including when you:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Visit our website at <a href="https://www.superlite.ai" className="text-action hover:underline">www.superlite.ai</a> or any website of ours that links to this Privacy Notice</li>
              <li>Download and use our mobile application (SuperLite.ai), or any other application of ours that links to this Privacy Notice</li>
              <li>Engage with us in other related ways, including any sales, marketing, or events</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Questions or concerns?</strong> Reading this Privacy Notice will help you understand your privacy rights and choices. We are responsible for making decisions about how your personal information is processed. If you do not agree with our policies and practices, please do not use our Services. If you still have any questions or concerns, please contact us at <a href="mailto:help@superlite.ai" className="text-action hover:underline">help@superlite.ai</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Summary of Key Points</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This summary provides key points from our Privacy Notice, but you can find out more details about any of these topics by clicking the link following each key point or by using our table of contents below to find the section you are looking for.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li><strong>What personal information do we process?</strong> When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us and the Services, the choices you make, and the products and features you use.</li>
              <li><strong>Do we process any sensitive personal information?</strong> Some of the information may be considered "special" or "sensitive" in certain jurisdictions, for example, your racial or ethnic origins, sexual orientation, and religious beliefs. We do not process sensitive personal information.</li>
              <li><strong>Do we collect any information from third parties?</strong> We do not collect any information from third parties.</li>
              <li><strong>How do we process your information?</strong> We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with the law. We may also process your information for other purposes with your consent. We process your information only when we have a valid legal reason to do so.</li>
              <li><strong>In what situations and with which parties do we share personal information?</strong> We may share information in specific situations and with specific third parties.</li>
              <li><strong>How do we keep your information safe?</strong> We have adequate organizational and technical processes and procedures in place to protect your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information.</li>
              <li><strong>What are your rights?</strong> Depending on where you are located geographically, the applicable privacy law may mean you have certain rights regarding your personal information.</li>
              <li><strong>How do you exercise your rights?</strong> The easiest way to exercise your rights is by contacting us. We will consider and act upon any request in accordance with applicable data protection laws.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Want to learn more about what we do with any information we collect? Review the Privacy Notice in full.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Table of Contents</h2>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>What Information Do We Collect?</li>
              <li>How Do We Process Your Information?</li>
              <li>What Legal Bases Do We Rely On to Process Your Personal Information?</li>
              <li>When and With Whom Do We Share Your Personal Information?</li>
              <li>Do We Use Cookies and Other Tracking Technologies?</li>
              <li>Do We Offer Artificial Intelligence-Based Products?</li>
              <li>How Do We Handle Your Social Logins?</li>
              <li>How Long Do We Keep Your Information?</li>
              <li>How Do We Keep Your Information Safe?</li>
              <li>What Are Your Privacy Rights?</li>
              <li>Controls for Do-Not-Track Features</li>
              <li>Do United States Residents Have Specific Privacy Rights?</li>
              <li>Do Other Regions Have Specific Privacy Rights?</li>
              <li>User Content and Server-Side Storage</li>
              <li>Do We Make Updates to This Notice?</li>
              <li>How Can You Contact Us About This Notice?</li>
              <li>How Can You Review, Update, or Delete the Data We Collect From You?</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. What Information Do We Collect?</h2>
            <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Personal information you disclose to us</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We collect personal information that you provide to us.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The personal information that we collect depends on the context of your interactions with us and the Services, the choices you make, and the products and features you use.
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Sensitive Information</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We do not process sensitive information.
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Social Media Login Data</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may provide you with the option to register with us using your existing social media account details, like your Facebook, X, or other social media account. If you choose to register in this way, we will collect certain profile information about you from the social media provider, as described in the section called 'HOW DO WE HANDLE YOUR SOCIAL LOGINS?' below.
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Application Data</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you use our application(s), we also may collect the following information if you choose to provide us with access or permission:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li><strong>Mobile Device Data.</strong> We automatically collect device information (such as your mobile device ID, model, and manufacturer), operating system, version information and system configuration information, device and application identification numbers, browser type and version, hardware model Internet service provider and/or mobile carrier, and Internet Protocol (IP) address (or proxy server). If you are using our application(s), we may also collect information about the phone network associated with your mobile device, your mobile device's operating system or platform, the type of mobile device you use, your mobile device's unique device ID, and information about the features of our application(s) you accessed.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This information is primarily needed to maintain the security and operation of our application(s), for troubleshooting, and for our internal analytics and reporting purposes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              All personal information that you provide to us must be true, complete, and accurate, and you must notify us of any changes to such personal information.
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">Information automatically collected</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>Some information — such as your Internet Protocol (IP) address and/or browser and device characteristics — is collected automatically when you visit our Services.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We automatically collect certain information when you visit, use, or navigate the Services. This information does not reveal your specific identity (like your name or contact information) but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, referring URLs, device name, country, location, information about how and when you use our Services, and other technical information. This information is primarily needed to maintain the security and operation of our Services, and for our internal analytics and reporting purposes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The information we collect includes:
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Log and Usage Data.</strong> Log and usage data is service-related, diagnostic, usage, and performance information our servers automatically collect when you access or use our Services and which we record in log files. Depending on how you interact with us, this log data may include your IP address, device information, browser type, and settings and information about your activity in the Services (such as the date/time stamps associated with your usage, pages and files viewed, searches, and other actions you take such as which features you use), device event information (such as system activity, error reports (sometimes called 'crash dumps'), and hardware settings).
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Device Data.</strong> We collect device data such as information about your computer, phone, tablet, or other device you use to access the Services. Depending on the device used, this device data may include information such as your IP address (or proxy server), device and application identification numbers, location, browser type, hardware model, Internet service provider and/or mobile carrier, operating system, and system configuration information.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Location Data.</strong> We collect location data such as information about your device's location, which can be either precise or imprecise. How much information we collect depends on the type and settings of the device you use to access the Services. For example, we may use GPS and other technologies to collect geolocation data that tells us your current location (based on your IP address). You can opt out of allowing us to collect this information either by refusing access to the information or by disabling your Location setting on your device. However, if you choose to opt out, you may not be able to use certain aspects of the Services.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Google API</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our use of information received from Google APIs will adhere to Google API Services User Data Policy, including the Limited Use requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. How Do We Process Your Information?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with the law. We may also process your information for other purposes with your consent.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We process your personal information for a variety of reasons, depending on how you interact with our Services, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>To facilitate account creation and authentication and otherwise manage user accounts.</li>
              <li>To deliver and facilitate delivery of services to the user.</li>
              <li>To respond to user inquiries/offer support to users.</li>
              <li>To send administrative information to you.</li>
              <li>To fulfill and manage your orders.</li>
              <li>To enable user-to-user communications.</li>
              <li>To request feedback.</li>
              <li>To send you marketing and promotional communications.</li>
              <li>To protect our Services.</li>
              <li>To enforce our terms, conditions, and policies for business purposes, to comply with legal and regulatory requirements, or in connection with our contract.</li>
              <li>To respond to legal requests and prevent harm.</li>
              <li>To deliver targeted advertising to you.</li>
              <li>To administer prize draws and competitions.</li>
              <li>To evaluate and improve our Services, products, marketing, and your experience.</li>
              <li>To identify usage trends.</li>
              <li>To determine the effectiveness of our marketing and promotional campaigns.</li>
              <li>To save or protect an individual's vital interest.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. What Legal Bases Do We Rely On to Process Your Personal Information?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We only process your personal information when we believe it is necessary and we have a valid legal reason to do so under applicable law, like with your consent, to comply with laws, to provide you with services to enter into or fulfill our contractual obligations, to protect your rights, or to fulfill our legitimate business interests.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you are located in the EU or UK, this section applies to you.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The General Data Protection Regulation (GDPR) and UK GDPR require us to explain the valid legal bases we rely on to process your personal information. As such, we may rely on the following legal bases to process your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li><strong>Consent.</strong> We may process your information if you have given us permission (i.e., consent) to use your personal information for a specific purpose. You can withdraw your consent at any time.</li>
              <li><strong>Legal Obligations.</strong> We may process your information where we believe it is necessary for compliance with our legal obligations, such as to cooperate with a law enforcement body or regulatory agency, exercise or defend our legal rights, or disclose your information as evidence in litigation in which we are involved.</li>
              <li><strong>Vital Interests.</strong> We may process your information where we believe it is necessary to protect your vital interests or the vital interests of a third party, such as situations involving potential threats to the safety of any person.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you are located in Canada, this section applies to you.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may process your information if you have given us specific permission (i.e. express consent) to use your personal information for a specific purpose, or in situations where your permission can be inferred (i.e. implied consent). You can withdraw your consent at any time.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In some exceptional cases, we may be legally permitted under applicable law to process your information without your consent, including, for example:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>If collection is clearly in the interests of an individual and consent cannot be obtained in a timely way</li>
              <li>For investigations and fraud detection and prevention</li>
              <li>For business transactions provided certain conditions are met</li>
              <li>If it is contained in a witness statement and the collection is necessary to assess, process, or settle an insurance claim</li>
              <li>For identifying injured, ill, or deceased persons and communicating with next of kin</li>
              <li>If we have reasonable grounds to believe an individual has been, is, or may be victim of financial abuse</li>
              <li>If it is reasonable to expect collection and use with consent would compromise the availability or the accuracy of the information and the collection is reasonable for purposes related to investigating a breach of an agreement or a contravention of the laws of Canada or a province</li>
              <li>If disclosure is required to comply with a subpoena, warrant, court order, or rules of the court relating to the production of records</li>
              <li>If it was produced by an individual in the course of their employment, business, or profession and the collection is consistent with the purposes for which the information was produced</li>
              <li>If the collection is solely for journalistic, artistic, or literary purposes</li>
              <li>If the information is publicly available and is specified by the regulations</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may disclose de-identified information for approved research or statistics projects, subject to ethics oversight and confidentiality commitments.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. When and With Whom Do We Share Your Personal Information?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We may share information in specific situations described in this section and/or with the following third parties.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may need to share your personal information in the following situations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li><strong>Business Transfers.</strong> We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Do We Use Cookies and Other Tracking Technologies?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We may use cookies and other tracking technologies to collect and store your information.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may use cookies and similar tracking technologies (like web beacons and pixels) to gather information when you interact with our Services. Some online tracking technologies help us maintain the security of our Services and your account, prevent crashes, fix bugs, save your preferences, and assist with basic site functions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We also permit third parties and service providers to use online tracking technologies on our Services for analytics and advertising, including to help manage and display advertisements, to tailor advertisements to your interests, or to send abandoned shopping cart reminders (depending on your communication preferences). The third parties and service providers use their technology to provide advertising about products and services tailored to your interests which may appear either on our Services or on other websites.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the extent these online tracking technologies are deemed to be a 'sale'/'sharing' (which includes targeted advertising, as defined under the applicable laws) under applicable US state laws, you can opt out of these online tracking technologies by submitting a request as described below under section 'DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?'
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Notice.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Firebase Analytics</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may share your information with Firebase Analytics to track and analyse the use of the Services. To opt out of being tracked by Firebase Analytics across the Services, visit <a href="https://tools.google.com/dlpage/gaoptout" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">https://tools.google.com/dlpage/gaoptout</a>. For more information on the privacy practices of Google, please visit the <a href="https://policies.google.com/privacy" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">Google Privacy & Terms page</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Do We Offer Artificial Intelligence-Based Products?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We offer products, features, or tools powered by artificial intelligence, machine learning, or similar technologies.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              As part of our Services, we offer products, features, or tools powered by artificial intelligence, machine learning, or similar technologies (collectively, 'AI Products'). These tools are designed to enhance your experience and provide you with innovative solutions. The terms in this Privacy Notice govern your use of the AI Products within our Services.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Our AI Products</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our AI Products are designed for the following functions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Offline AI Assistant</li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>How We Process Your Data Using AI</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
            All personal information processed using our AI Products is handled in line with our Privacy Notice and our agreement with third parties. This ensures high security and safeguards your personal information throughout the process, giving you peace of mind about your data's safety.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. How Do We Handle Your Social Logins?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>If you choose to register or log in to our Services using a social media account, we may have access to certain information about you.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our Services may offer you the ability to register and log in using your third-party social media account details (like your Facebook or Twitter logins). Where you choose to do this, we will receive certain profile information about you from your social media provider. The profile information we receive may vary depending on the social media provider concerned, but will often include your name, email address, friends list, and profile picture, as well as other information you choose to make public on such a social media platform.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We will use the information we receive only for the purposes that are described in this Privacy Notice or that are otherwise made clear to you on the relevant Services. Please note that we do not control, and are not responsible for, other uses of your personal information by your third-party social media provider. We recommend that you review their privacy notice to understand how they collect, use, and share your personal information, and how you can set your privacy preferences on their sites and apps.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. How Long Do We Keep Your Information?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We keep your information for as long as necessary to fulfill the purposes outlined in this Privacy Notice unless otherwise required by law.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We will only keep your personal information for as long as it is necessary for the purposes set out in this Privacy Notice, unless a longer retention period is required or permitted by law (such as tax, accounting, or other legal requirements). No purpose in this notice will require us keeping your personal information for longer than the period of time in which users have an account with us.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              When we have no ongoing legitimate business need to process your personal information, we will either delete or anonymize such information, or, if this is not possible (for example, because your personal information has been stored in backup archives), then we will securely store your personal information and isolate it from any further processing until deletion is possible.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. How Do We Keep Your Information Safe?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>We aim to protect your personal information through a system of organizational and technical security measures.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We have implemented appropriate and reasonable technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information. Although we will do our best to protect your personal information, transmission of personal information to and from our Services is at your own risk. You should only access the Services within a secure environment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. What Are Your Privacy Rights?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>Depending on your state of residence in the US or in some regions, such as the European Economic Area (EEA), United Kingdom (UK), and Canada, you have rights that allow you greater access to and control over your personal information. You may review, change, or terminate your account at any time.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In some regions (like the EEA, UK, and Canada), you have certain rights under applicable data protection laws. These may include the right (i) to request access and obtain a copy of your personal information, (ii) to request rectification or erasure; (iii) to restrict the processing of your personal information; and (iv) if applicable, to data portability. In certain circumstances, you may also have the right to object to the processing of your personal information. You can make such a request by contacting us by using the contact details provided in the section "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?" below.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We will consider and act upon any request in accordance with applicable data protection laws.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you are located in the EEA or UK and you believe we are unlawfully processing your personal information, you also have the right to complain to your local data protection supervisory authority. You can find their contact details here: <a href="https://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm</a>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you are located in Switzerland, the contact details for the data protection authorities are available here: <a href="https://www.edoeb.admin.ch/edoeb/en/home.html" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">https://www.edoeb.admin.ch/edoeb/en/home.html</a>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Withdrawing your consent:</strong> If we are relying on your consent to process your personal information, which may be express and/or implied consent depending on the applicable law, you have the right to withdraw your consent at any time. You can withdraw your consent at any time by contacting us by using the contact details provided in the section "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?" below.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              However, please note that this will not affect the lawfulness of the processing before its withdrawal nor, when applicable law allows, will it affect the processing of your personal information conducted in reliance on lawful processing grounds other than consent.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Opting out of marketing and promotional communications:</strong> You can unsubscribe from our marketing and promotional communications at any time by clicking on the unsubscribe link in the emails that we send, or by contacting us using the details provided in the section "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?" below. You will then be removed from the marketing lists. However, we may still communicate with you — for example, to send you service-related messages that are necessary for the administration and use of your account, to respond to service requests, or for other non-marketing purposes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Account Information</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you would at any time like to review or change the information in your account or terminate your account, you can:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Contact us using the contact information provided.</li>
              <li>Log in to your account settings and update your user account.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Upon your request to terminate your account, we will deactivate or delete your account and information from our active databases. However, we may retain some information in our files to prevent fraud, troubleshoot problems, assist with any investigations, enforce our legal terms and/or comply with applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">11. Controls for Do-Not-Track Features</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track ("DNT") feature or setting you can activate to signal your privacy preference not to have data about your online browsing activities monitored and collected. At this stage, no uniform technology standard for recognizing and implementing DNT signals has been finalized. As such, we do not currently respond to DNT browser signals or any other mechanism that automatically communicates your choice not to be tracked online. If a standard for online tracking is adopted that we must follow in the future, we will inform you about that practice in a revised version of this Privacy Notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">12. Do United States Residents Have Specific Privacy Rights?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>If you are a resident of California, Colorado, Connecticut, Delaware, Florida, Indiana, Iowa, Kentucky, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Rhode Island, Tennessee, Texas, Utah, or Virginia, you may have the right to request access to and receive details about the personal information we maintain about you and how we have processed it, correct inaccuracies, get a copy of, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. These rights may be limited in some circumstances by applicable law. More information is provided below.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>What categories of personal information do we collect?</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
            The table below shows the categories of personal information we have collected in the past twelve (12) months. The table includes illustrative examples of each category and does not reflect the personal information we collect from you. For a comprehensive inventory of all personal information we process, please refer to the section 'WHAT INFORMATION DO WE COLLECT?'
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full border-collapse border border-muted">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-muted p-3 text-left text-foreground font-semibold">Category</th>
                    <th className="border border-muted p-3 text-left text-foreground font-semibold">Examples</th>
                    <th className="border border-muted p-3 text-left text-foreground font-semibold">Collected</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-muted p-3"><strong>A. Identifiers</strong></td>
                    <td className="border border-muted p-3">Contact details, such as real name, email address, and account name</td>
                    <td className="border border-muted p-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>B. Personal information categories listed in the California Customer Records statute</strong></td>
                    <td className="border border-muted p-3">Name</td>
                    <td className="border border-muted p-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>C. Protected classification characteristics under California or federal law</strong></td>
                    <td className="border border-muted p-3">Gender, age, date of birth, race and ethnicity, national origin, marital status, and other demographic data</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>D. Commercial information</strong></td>
                    <td className="border border-muted p-3">Transaction information, purchase history, financial details, and payment information</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>E. Biometric information</strong></td>
                    <td className="border border-muted p-3">Fingerprints and voiceprints</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>F. Internet or other similar network activity</strong></td>
                    <td className="border border-muted p-3">Browsing history, search history, online behavior, interest data, and interactions with our and other websites, applications, systems, and advertisements</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>G. Geolocation data</strong></td>
                    <td className="border border-muted p-3">Device location</td>
                    <td className="border border-muted p-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>H. Audio, electronic, visual, thermal, olfactory, or similar information</strong></td>
                    <td className="border border-muted p-3">Images and audio, video or call recordings created in connection with our business activities</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>I. Professional or employment-related information</strong></td>
                    <td className="border border-muted p-3">Business contact details in order to provide you our Services at a business level or job title, work history, and professional qualifications if you apply for a job with us</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>J. Education Information</strong></td>
                    <td className="border border-muted p-3">Student records and directory information</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>K. Inferences drawn from other personal information</strong></td>
                    <td className="border border-muted p-3">Inferences drawn from any of the collected personal information listed above to create a profile or summary about, for example, an individual's preferences and characteristics</td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                  <tr>
                    <td className="border border-muted p-3"><strong>L. Sensitive personal Information</strong></td>
                    <td className="border border-muted p-3"></td>
                    <td className="border border-muted p-3">No</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may also collect other personal information outside of these categories through instances where you interact with us in person, online, or by phone or mail in the context of:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Receiving help through our customer support channels;</li>
              <li>Participation in customer surveys or contests; and</li>
              <li>Facilitation in the delivery of our Services and to respond to your inquiries.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Sources of Personal Information</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Learn more about the sources of personal information we collect in 'WHAT INFORMATION DO WE COLLECT?'
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>How do we use and share your personal information?</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              More information about our data collection and sharing practices can be found in this Privacy Notice.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You may contact us by email at help@superlite.ai, or by referring to the contact details at the bottom of this document.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you are using an authorized agent to exercise your right to opt out, we may deny a request if the authorized agent does not submit proof that they have been validly authorized to act on your behalf.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Will your information be shared with anyone else?</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may disclose your personal information with our service providers pursuant to a written contract between us and each service provider. Each service provider is a for-profit entity that processes the information on our behalf.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may use your personal information for our own business purposes, such as for undertaking internal research for technological development and demonstration. This is not considered to be "selling" of your personal information.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We have not disclosed, sold, or shared any personal information to third parties for a business or commercial purpose in the preceding twelve (12) months. We will not sell or share personal information in the future belonging to website visitors, users, and other consumers.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Your rights with respect to your personal data</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You have rights under certain US state data protection laws. However, these rights are not absolute, and in certain cases, we may decline your request as permitted by law. These rights include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Right to know whether or not we are processing your personal data</li>
              <li>Right to access your personal data</li>
              <li>Right to correct inaccuracies in your personal data</li>
              <li>Right to request the deletion of your personal data</li>
              <li>Right to obtain a copy of the personal data you previously shared with us</li>
              <li>Right to non-discrimination for exercising your rights</li>
              <li>Right to opt out of the processing of your personal data if it is used for targeted advertising (or sharing as defined under California's privacy law), the sale of personal data, or profiling in furtherance of decisions that produce legal or similarly significant effects ('profiling')</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Depending upon the state where you live, you may also have the following rights:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>Right to access the categories of personal data being processed (as permitted by applicable law, including the privacy law in Minnesota)</li>
              <li>Right to obtain a list of the categories of third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in California, Delaware, and Maryland)</li>
              <li>Right to obtain a list of specific third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in Minnesota and Oregon)</li>
              <li>Right to obtain a list of third parties to which we have sold personal data (as permitted by applicable law, including the privacy law in Connecticut)</li>
              <li>Right to review, understand, question, and depending on where you live, correct how personal data has been profiled (as permitted by applicable law, including the privacy law in Connecticut and Minnesota)</li>
              <li>Right to limit use and disclosure of sensitive personal data (as permitted by applicable law, including the privacy law in California)</li>
              <li>Right to opt out of the collection of sensitive data and personal data collected through the operation of a voice or facial recognition feature (as permitted by applicable law, including the privacy law in Florida)</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>How to Exercise Your Rights</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To exercise these rights, you can contact us by visiting our mobile application, by emailing us at <a href="mailto:help@superlite.ai" className="text-action hover:underline">help@superlite.ai</a>, or by referring to the contact details at the bottom of this document.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We will honour your opt-out preferences if you enact the Global Privacy Control (GPC) opt-out signal on your browser.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Under certain US state data protection laws, you can designate an authorised agent to make a request on your behalf. We may deny a request from an authorised agent that does not submit proof that they have been validly authorised to act on your behalf in accordance with applicable laws.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Request Verification</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Upon receiving your request, we will need to verify your identity to determine you are the same person about whom we have the information in our system. We will only use personal information provided in your request to verify your identity or authority to make the request. However, if we cannot verify your identity from the information already maintained by us, we may request that you provide additional information for the purposes of verifying your identity and for security or fraud-prevention purposes.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Appeals</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Under certain US state data protection laws, if we decline to take action regarding your request, you may appeal our decision by emailing us at help@superlite.ai. We will inform you in writing of any action taken or not taken in response to the appeal, including a written explanation of the reasons for the decisions. If your appeal is denied, you may submit a complaint to your state attorney general.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you submit the request through an authorised agent, we may need to collect additional information to verify your identity before processing your request and the agent will need to provide a written and signed permission from you to submit such request on your behalf.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>California 'Shine The Light' Law</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              California Civil Code Section 1798.83, also known as the 'Shine The Light' law, permits our users who are California residents to request and obtain from us, once a year and free of charge, information about categories of personal information (if any) we disclosed to third parties for direct marketing purposes and the names and addresses of all third parties with which we shared personal information in the immediately preceding calendar year. If you are a California resident and would like to make such a request, please submit your request in writing to us by using the contact details provided in the section 'HOW CAN YOU CONTACT US ABOUT THIS NOTICE?'  
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">13. Do Other Regions Have Specific Privacy Rights?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>You may have additional rights based on the country you reside in.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Australia and New Zealand</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We collect and process your personal information under the obligations and conditions set by Australia's Privacy Act 1988 and New Zealand's Privacy Act 2020 (Privacy Act).
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This Privacy Notice satisfies the notice requirements defined in both Privacy Acts, in particular: what personal information we collect from you, from which sources, for which purposes, and other recipients of your personal information.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you do not wish to provide the personal information necessary to fulfil their applicable purpose, it may affect our ability to provide our services, in particular:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              <li>offer you the products or services that you want</li>
              <li>respond to or help with your requests</li>
              <li>manage your account with us</li>
              <li>confirm your identity and protect your account</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At any time, you have the right to request access to or correction of your personal information. You can make such a request by contacting us by using the contact details provided in the section 'HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?'
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you believe we are unlawfully processing your personal information, you have the right to submit a complaint about a breach of the Australian Privacy Principles to the <a href="https://www.oaic.gov.au/privacy/privacy-complaints/lodge-a-privacy-complaint-with-us" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">Office of the Australian Information Commissioner</a> and a breach of New Zealand's Privacy Principles to the <a href="https://www.privacy.org.nz/your-rights/making-a-complaint-to-the-privacy-commissioner/" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">Office of New Zealand Privacy Commissioner</a>.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>Republic of South Africa</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At any time, you have the right to request access to or correction of your personal information. You can make such a request by contacting us by using the contact details provided in the section 'HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?'
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you are unsatisfied with the manner in which we address any complaint with regard to our processing of personal information, you can contact the office of the regulator, the details of which are:
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>The Information Regulator (South Africa)</strong>
            </p>
            <div className="space-y-2 text-muted-foreground mb-4">
              <p>
                <a href="https://inforegulator.org.za/" className="text-action hover:underline" target="_blank" rel="noopener noreferrer">The Information Regulator(South Africa)</a>
              </p>
              <p>
                General enquiries: <a href="mailto:enquiries@inforegulator.org.za" className="text-action hover:underline">enquiries@inforegulator.org.za</a>
              </p>
              <p>
                Complaints (complete POPIA/PAIA form 5): <a href="mailto:PAIAComplaints@inforegulator.org.za" className="text-action hover:underline">PAIAComplaints@inforegulator.org.za</a> & <a href="mailto:POPIAComplaints@inforegulator.org.za" className="text-action hover:underline">POPIAComplaints@inforegulator.org.za</a>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">14. User Content and Server-Side Storage</h2>
            <p className="text-muted-foreground leading-relaxed">
              Superlite.ai is designed for local processing. All data and content you create, submit, or upload within the app is processed exclusively on your device. We do not collect, store, or transmit this content to our servers. Content will only leave your device if you use an optional, explicit feature (such as sharing, exporting, or cloud backup) that you voluntarily initiate.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">15. Do We Make Updates to This Notice?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>In Short:</strong> <em>Yes, we will update this notice as necessary to stay compliant with relevant laws.</em>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may update this Privacy Notice from time to time. The updated version will be indicated by an updated "Revised" date and the updated version will be effective as soon as it is accessible. If we make material changes to this Privacy Notice, we may notify you either by prominently posting a notice of such changes or by directly sending you a notification. We encourage you to review this Privacy Notice frequently to be informed of how we are protecting your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">16. How Can You Contact Us About This Notice?</h2>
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
            <h2 className="text-2xl font-semibold text-foreground mb-4">17. How Can You Review, Update, or Delete the Data We Collect From You?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Based on the applicable laws of your country or state of residence in the India/US, you may have the right to request access to the personal information we collect from you, details about how we have processed it, correct inaccuracies, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. These rights may be limited in some circumstances by applicable law.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              To request to review, update, or delete your personal information, please visit our mobile application.
            </p>
          </section>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default Privacy;