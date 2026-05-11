import type { ReactNode } from "react";

import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";

export const metadata = {
  title: "Terms of Service — WellsGroup",
  description:
    "The legally binding terms that govern your use of the WellsGroup website and services — eligibility, intellectual property, disclaimers, liability, and how disputes are resolved.",
};

/**
 * Terms of Service — Figma node 916:38363.
 *
 * Long-form legal page. Layout:
 *   TopBar → HeroFrame(Navbar + centered Terms of Service H1) →
 *   Light rounded-top body with 16 sections (intro + 15 H2 blocks) →
 *   NewsletterCta → Footer.
 *
 * Verbatim copy preserved from the Figma source — including several
 * Figma placeholders left intact:
 *   - Eligibility: `at least  years old` (double space, missing
 *     numeral).
 *   - Limitation of Liability: `the twelve () months` (empty parens)
 *     and `one hundred dollars ($00)` (Figma source value).
 *   - Governing Law: `[Insert State/Country]` and
 *     `[Insert Jurisdiction]` bracketed placeholders.
 * These are intentional design-system placeholders that legal will
 * fill before publishing; preserve them rather than guessing values.
 */
export default function TermsOfServicePage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/terms-of-service-bg.mp4">
          <Navbar />
          <div className="flex flex-col items-center justify-center overflow-clip py-[100px] w-full">
            <div className="flex gap-[64px] items-center justify-center max-w-[1280px] w-full">
              <div className="flex flex-col gap-[24px] items-start w-[720px]">
                <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-center text-white tracking-[-1px] w-full">
                  Terms of Service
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
                "These Terms of Service (“Terms”) govern your access to and use of the WellsGroup website located at ["
              }
              <a
                href="https://wellsgroup.io/"
                className="text-[#008adf] hover:underline"
              >
                https://wellsgroup.io/
              </a>
              {
                "] (the “Website”) and any related communications, consultations, deliverables, or services provided by WellsGroup (collectively, the “Services”). These Terms form a legally binding agreement between you and WellsGroup (“WellsGroup,” “we,” “us,” or “our”)."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "By accessing the Website or using the Services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must not use the Website or Services."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="About WellsGroup">
            <PolicyParagraph>
              {
                "WellsGroup is a high-end systems engineering firm specializing in Digital Growth & Visibility and BPO & Call Center Solutions. Our work includes, but is not limited to, architecture design, analytics and attribution infrastructure, marketing automation systems, SEO systems, paid advertising infrastructure, CRM/ERP integrations, and operational workflows including call center execution inside client-controlled platforms."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "WellsGroup operates with an “operator mindset,” meaning we build and maintain infrastructure designed to perform under real production conditions. However, nothing in these Terms creates a partnership, employment, joint venture, or fiduciary relationship between WellsGroup and any user unless expressly agreed in writing."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Eligibility and Use of the Website ">
            <PolicyParagraph>
              {
                "You may use the Website only if you are at least  years old (or the age of majority in your jurisdiction) and capable of forming a binding contract. You agree that you will use the Website lawfully and will not use the Website in a way that could damage, disable, overburden, or impair the Website or interfere with any other party’s use."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "You may not attempt to gain unauthorized access to any systems, servers, or networks connected to the Website. You may not introduce malicious code, attempt scraping in a manner that harms performance, or engage in any activity that creates security risk or operational instability."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Services, Consultations, and No Guarantee of Results">
            <PolicyParagraph>
              {
                "Information on the Website is provided for general informational purposes and does not constitute professional, legal, financial, or compliance advice. Any consultations or communications with WellsGroup do not create a client relationship unless and until a formal written agreement is executed."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "While WellsGroup designs systems intended to improve operational performance, visibility, and efficiency, you acknowledge that outcomes depend on many external variables outside our control, including but not limited to platform policies, algorithm changes, market conditions, competitor behavior, and client-side implementation decisions. Therefore, WellsGroup does not guarantee specific results such as rankings, revenue, lead volume, conversion rates, or advertising performance unless explicitly stated in a signed agreement."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Client Agreements and Order of Precedence ">
            <PolicyParagraph>
              {
                "If you engage WellsGroup for services, the engagement may be governed by a separate written agreement, proposal, statement of work (“SOW”), master services agreement (“MSA”), or similar contract (“Client Agreement”). If a Client Agreement exists, it will control over these Terms to the extent of any conflict."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "These Terms apply to general Website use and non-contractual interactions. They do not replace or override signed commercial agreements."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Intellectual Property Rights ">
            <PolicyParagraph>
              {
                "All content on the Website, including text, graphics, branding, trademarks, service descriptions, designs, code snippets, and other materials (“Content”), is owned by WellsGroup or its licensors and is protected by applicable intellectual property laws. You may view and use the Content only for your personal or internal business informational purposes."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "You may not copy, reproduce, distribute, modify, publish, transmit, create derivative works from, or exploit the Content without WellsGroup’s prior written consent."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If WellsGroup provides deliverables under a Client Agreement, intellectual property rights and licensing terms will be defined in that agreement. Unless otherwise agreed in writing, WellsGroup retains ownership of pre-existing tools, frameworks, templates, methodologies, and system designs that are reused across projects."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="User Submissions and Feedback ">
            <PolicyParagraph>
              {
                "If you submit information through the Website (such as contact forms, messages, scheduling requests, or feedback), you represent that the information is accurate and that you have the right to share it. You grant WellsGroup the right to use submitted information to respond to your request and to improve our Services."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If you provide feedback, suggestions, or ideas, you acknowledge that WellsGroup may use them without restriction or compensation, unless otherwise prohibited by law."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Privacy and Cookies ">
            <PolicyParagraph>
              {
                "Your use of the Website is also governed by our Privacy Policy and Cookie Policy. By using the Website, you consent to the collection and use of information as described in those policies."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Data Sovereignty and Client Systems (BPO & Integrations)">
            <PolicyParagraph>
              {
                "WellsGroup builds systems with Data Sovereignty principles, meaning clients maintain ownership of their data and, where feasible, data is processed within client-controlled environments. In BPO and call center engagements, WellsGroup agents may operate inside client CRMs/ERPs or support tools using secure access methods. In such cases, WellsGroup may process personal data strictly under client instruction and in accordance with applicable agreements."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If you are an end customer of a WellsGroup client and you interact with a system operated by WellsGroup on behalf of that client, your relationship may be governed by the client’s policies and terms. WellsGroup does not control client data usage decisions outside the scope of contracted processing."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Third-Party Services and Links ">
            <PolicyParagraph>
              {
                "The Website may include links to third-party websites or services. WellsGroup does not control third-party sites and is not responsible for their content, policies, or practices. Your use of third-party services is at your own risk and subject to their separate terms."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "In addition, WellsGroup may use third-party platforms to provide infrastructure, analytics, scheduling, communications, or integrations. WellsGroup is not responsible for outages, changes, or failures caused by third-party services outside our control."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Disclaimers ">
            <PolicyParagraph>
              {
                "The Website and Content are provided on an “AS IS” and “AS AVAILABLE” basis. To the maximum extent permitted by law, WellsGroup disclaims all warranties of any kind, whether express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "WellsGroup does not warrant that the Website will be uninterrupted, error-free, secure, or free of viruses or other harmful components. You are responsible for implementing safeguards to protect your devices and systems."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Limitation of Liability ">
            <PolicyParagraph>
              {
                "To the maximum extent permitted by law, WellsGroup will not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, loss of revenue, loss of data, business interruption, or reputational harm arising from or related to your use of the Website or Services."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "To the maximum extent permitted by law, WellsGroup’s total liability for any claim arising out of or relating to the Website or these Terms will not exceed the amount paid by you (if any) to WellsGroup for access to the Website during the twelve () months prior to the event giving rise to the claim, or one hundred dollars ($00), whichever is greater."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Some jurisdictions do not allow certain limitations of liability, so some of the above limitations may not apply to you."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Indemnification ">
            <PolicyParagraph>
              {
                "You agree to defend, indemnify, and hold harmless WellsGroup and its officers, directors, employees, contractors, and affiliates from and against any claims, damages, liabilities, losses, costs, and expenses (including reasonable legal fees) arising from or related to your use of the Website, your violation of these Terms, or your infringement of any rights of another party."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Suspension and Termination ">
            <PolicyParagraph>
              {
                "WellsGroup reserves the right to suspend or terminate your access to the Website at any time, with or without notice, if we believe you have violated these Terms or if your use presents a security risk, operational risk, or legal exposure."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Termination does not affect any rights or obligations that by their nature should survive, including intellectual property rights, disclaimers, limitation of liability, indemnification, and governing law."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Governing Law and Dispute Resolution ">
            <PolicyParagraph>
              {
                "These Terms are governed by the laws of [Insert State/Country], without regard to conflict-of-law principles. You agree that any dispute arising out of or relating to these Terms or the Website will be resolved exclusively in the courts located in [Insert Jurisdiction], unless otherwise required by applicable law."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If permitted, you agree to attempt informal resolution by contacting WellsGroup before initiating legal proceedings."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Changes to These Terms ">
            <PolicyParagraph>
              {
                "WellsGroup may update these Terms from time to time to reflect changes to the Website, Services, legal requirements, or operational practices. When we do, we will update the “Last Updated” date above. Your continued use of the Website after changes become effective constitutes acceptance of the updated Terms."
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
