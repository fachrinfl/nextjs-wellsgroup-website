import type { ReactNode } from "react";

import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";

export const metadata = {
  title: "Privacy Policy — WellsGroup",
  description:
    "How WellsGroup collects, uses, stores, discloses, and safeguards personal information across our website, communications, and services — plus your rights, choices, and how to contact us.",
};

/**
 * Privacy Policy — Figma node 915:45933.
 *
 * Long-form legal page. Layout:
 *   TopBar → HeroFrame(Navbar + centered Privacy Policy H1) →
 *   Light rounded-top body with 15 sections (intro + 14 H2 blocks) →
 *   NewsletterCta → Footer.
 *
 * Body uses an `<article>` constrained to `max-w-[1280px]` with each
 * H2 + paragraph stack matching the Figma 36/1.2 + 16/1.6 scale.
 * Verbatim copy preserved from the Figma source — including the
 * trailing-space H2s in `Information We Collect `, `Disclosure of
 * Information `, `Data Sovereignty and Client-Controlled Systems `,
 * `Data Retention `, `Security of Information `, `International Data
 * Transfers `, `Your Rights and Choices `, `Children's Privacy `,
 * `Changes to This Privacy Policy `, and `Contact Us `.
 */
export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/privacy-policy-bg.mp4">
          <Navbar />
          <div className="flex flex-col items-center justify-center overflow-clip py-[100px] w-full">
            <div className="flex gap-[64px] items-center justify-center max-w-[1280px] w-full">
              <div className="flex flex-col gap-[24px] items-start w-[720px]">
                <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-center text-white tracking-[-1px] w-full">
                  Privacy Policy
                </h1>
              </div>
            </div>
          </div>
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <section className="bg-[#fbfbfb] flex flex-col gap-[64px] items-center px-[148px] py-[100px] rounded-[64px] w-full">
          <PolicyBlock>
            <PolicyParagraph>
              {
                "WellsGroup (“WellsGroup,” “we,” “us,” or “our”) respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store, disclose, and safeguard information when you visit our website, communicate with us, request information, or engage with WellsGroup for services (collectively, the “Services”). By accessing or using our Services, you acknowledge that you have read and understood this Privacy Policy. If you do not agree with this Privacy Policy, you should not use our website or Services."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Scope of This Policy">
            <PolicyParagraph>
              {
                "This Privacy Policy applies to information collected through our website and through communications and service engagement channels such as email, web forms, scheduling systems, or other business contact points. In certain cases, WellsGroup may also process data on behalf of business clients (for example, through BPO and call center operations integrated into a client’s CRM or ERP). In those cases, WellsGroup may act as a service provider or processor, and the client’s privacy terms may also apply."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Information We Collect ">
            <PolicyParagraph>
              {
                "We collect information that you provide directly to us, including personal details such as your name, email address, phone number, company name, and any information you submit through inquiry forms, consultations, onboarding discussions, or other communications. If you choose to share project requirements, operational details, or business context, that information may also be collected and stored for the purpose of evaluating, designing, and operating systems relevant to the requested engagement."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "We also collect certain technical and usage information automatically when you visit our website. This may include your IP address, browser type, device type, operating system, approximate geographic location derived from IP, referral URLs, pages visited, time spent on pages, and general website interaction patterns. This information is used to understand how visitors interact with our site, improve site functionality, enhance performance, and support analytics and attribution."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "We may use cookies and similar tracking technologies to collect or store information. Cookies are small data files placed on your device that allow websites to function efficiently and help improve user experience. Some cookies are necessary for core site operation, while others may be used for analytics, performance measurement, and marketing attribution. You can control cookie use in your browser settings; however, disabling cookies may reduce the functionality or performance of certain website features."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="How We Use Your Information">
            <PolicyParagraph>
              {
                "We use personal information for legitimate business purposes, including to respond to inquiries, provide requested information, schedule consultations, deliver service communications, and perform onboarding where applicable. We also use collected information to maintain and improve our website, monitor performance, detect and prevent fraud or misuse, and support internal operations such as recordkeeping, reporting, and service optimization."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Where applicable, WellsGroup may use information to build and maintain integrated operational infrastructure, including analytics pipelines, marketing automation, attribution systems, and operational workflows. Any such processing is performed to support the service engagement and to ensure the systems we design operate reliably under production conditions."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Legal Basis for Processing (Where Applicable)">
            <PolicyParagraph>
              {
                "Where required under applicable privacy laws, WellsGroup processes personal information based on one or more lawful bases. These may include your consent (for example, where you opt into marketing communications), contractual necessity (where processing is required to deliver services you request), legitimate interests (such as maintaining secure operations, improving systems, and measuring performance), and legal obligations (where processing is required to comply with laws, regulations, or lawful requests)."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Disclosure of Information ">
            <PolicyParagraph>
              {
                "WellsGroup may share personal information with third-party service providers that support our business operations. This may include providers for hosting, cloud infrastructure, security monitoring, analytics platforms, communications tools, scheduling systems, and customer relationship management tools. These service providers are only permitted to access or process personal information to the extent necessary to perform services for WellsGroup and are expected to maintain reasonable confidentiality and security standards."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "We may also disclose information if required to do so by law, regulation, court order, subpoena, or other lawful process. Additionally, we may disclose information where we believe disclosure is necessary to protect the rights, safety, or security of WellsGroup, our clients, users, or others, including for the purpose of investigating or preventing fraud, security incidents, or misuse."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If WellsGroup is involved in a business transaction such as a merger, acquisition, financing, restructuring, or sale of assets, personal information may be transferred as part of that transaction, subject to appropriate confidentiality and privacy protections."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              WellsGroup does not sell personal information to third parties.
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Data Sovereignty and Client-Controlled Systems ">
            <PolicyParagraph>
              {
                "WellsGroup operates with a Data Sovereignty standard. This means that clients retain full ownership and control of their business data, and where feasible, WellsGroup designs systems that keep operational data within the client’s secure environments. In BPO and call center operations, agents may work directly within client CRM/ERP platforms through secure access methods. In such cases, WellsGroup may process data strictly under client instruction and only for the purpose of delivering contracted services."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If you are an end customer of a WellsGroup client and your information is processed in the course of that client’s operations, your privacy rights and requests should typically be directed to the client, as they control the purposes and means of processing in that relationship."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Data Retention ">
            <PolicyParagraph>
              {
                "WellsGroup retains personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including service delivery, internal business operations, security, compliance, and dispute resolution. Retention periods vary depending on the nature of the information and legal requirements. When personal information is no longer required, we take reasonable steps to delete, anonymize, or securely dispose of it."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Security of Information ">
            <PolicyParagraph>
              {
                "We implement reasonable administrative, technical, and organizational safeguards designed to protect personal information from unauthorized access, misuse, loss, alteration, or disclosure. These safeguards may include access control, authentication policies, secure storage practices, monitoring, and ongoing security hardening. However, no system can guarantee absolute security, and WellsGroup cannot ensure or warrant the security of information transmitted electronically."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="International Data Transfers ">
            <PolicyParagraph>
              {
                "Depending on your location and the nature of our operations, your information may be processed in countries other than your own, including countries where data protection laws may differ. Where required by law, we take steps to ensure that appropriate safeguards are in place to protect personal information in connection with cross-border transfers."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Your Rights and Choices ">
            <PolicyParagraph>
              {
                "Depending on your jurisdiction, you may have rights related to your personal information, including the right to request access to the information we hold about you, request corrections to inaccurate data, request deletion where legally permitted, object to certain processing, and withdraw consent where processing is based on consent. You may also opt out of marketing communications at any time by using the unsubscribe link included in our emails or by contacting us directly."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "We may request verification of identity before fulfilling certain requests, and we may deny or limit requests where legally permitted or required."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Children’s Privacy ">
            <PolicyParagraph>
              {
                "Our website and Services are not intended for children under the age of 13 (or the minimum age required by applicable law), and we do not knowingly collect personal information from children. If you believe that a child has provided us personal information, you may contact us so we can take appropriate action."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Third-Party Links">
            <PolicyParagraph>
              {
                "Our website may include links to third-party websites or services. This Privacy Policy does not apply to third parties, and WellsGroup is not responsible for the privacy practices, content, or security of external websites. You should review the privacy policies of those third parties before providing them with personal information."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Changes to This Privacy Policy ">
            <PolicyParagraph>
              {
                "WellsGroup may update this Privacy Policy from time to time to reflect operational, legal, or technical changes. When we make changes, we will update the “Last Updated” date at the top of this page. Continued use of our Services after updates become effective constitutes acceptance of the revised Privacy Policy."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Contact Us ">
            <PolicyParagraph>
              {
                "If you have questions about this Privacy Policy or would like to exercise your privacy rights, you may contact us."
              }
            </PolicyParagraph>
          </PolicyBlock>
        </section>
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}

function PolicyBlock({
  heading,
  children,
}: {
  heading?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[24px] items-start max-w-[1280px] w-full">
      {heading ? (
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
          {heading}
        </h2>
      ) : null}
      <div className="flex flex-col gap-[16px] items-start w-full">{children}</div>
    </div>
  );
}

function PolicyParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
      {children}
    </p>
  );
}
