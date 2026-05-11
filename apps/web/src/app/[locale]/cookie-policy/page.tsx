import type { ReactNode } from "react";

import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";

export const metadata = {
  title: "Cookie Policy — WellsGroup",
  description:
    "How WellsGroup uses cookies and similar tracking technologies on wellsgroup.io — what we collect, how we use it, how to manage your preferences, and how server-side measurement fits in.",
};

/**
 * Cookie Policy — Figma node 915:42026.
 *
 * Long-form legal page. Layout:
 *   TopBar → HeroFrame(Navbar + centered Cookie Policy H1) →
 *   Light rounded-top body with 10 sections (intro + 9 H2 blocks) →
 *   NewsletterCta → Footer.
 *
 * Body uses an `<article>` constrained to `max-w-[1280px]` with
 * each H2 + paragraph stack matching the Figma 36/1.2 + 16/1.6
 * scale. Verbatim copy preserved from the Figma source — including
 * trailing-space H2s in `What Cookies Are `, `Third‑Party Cookies `,
 * `Updates to This Cookie Policy `, and the longer `Server-Side
 * Tracking and Attribution (Important Notice) `.
 */
export default function CookiePolicyPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/cookie-policy-bg.mp4">
          <Navbar />
          <div className="flex flex-col items-center justify-center overflow-clip py-[100px] w-full">
            <div className="flex gap-[64px] items-center justify-center max-w-[1280px] w-full">
              <div className="flex flex-col gap-[24px] items-start w-[720px]">
                <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-center text-white tracking-[-1px] w-full">
                  Cookie Policy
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
                "This Cookie Policy explains how WellsGroup (“WellsGroup,” “we,” “us,” or “our”) uses cookies and similar tracking technologies when you visit our website at ["
              }
              <a
                href="https://wellsgroup.io/"
                className="text-[#008adf] hover:underline"
              >
                https://wellsgroup.io/
              </a>
              {"] (the “Website”). This policy should be read together with our "}
              <a href="/privacy-policy" className="text-[#008adf] hover:underline">
                Privacy Policy
              </a>
              {", which explains how we handle personal information more broadly."}
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "By continuing to browse or use our Website, you consent to our use of cookies and similar technologies as described in this Cookie Policy, unless you disable them through your browser settings or cookie preference tools where available."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="What Cookies Are ">
            <PolicyParagraph>
              {
                "Cookies are small text files stored on your device (computer, phone, or tablet) when you visit a website. Cookies allow websites to recognize your device, store certain preferences, and improve the performance and usability of the site. Cookies may be set by the website you are visiting (“first-party cookies”) or by third-party services integrated into the website (“third-party cookies”)."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "In addition to cookies, we may use similar technologies such as pixels, tags, scripts, and local storage. These technologies operate in a comparable way to cookies and are often used to measure website usage and performance."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Why We Use Cookies">
            <PolicyParagraph>
              {
                "WellsGroup uses cookies and related technologies to ensure the Website functions properly, to improve user experience, to understand how visitors interact with our content, and to measure the effectiveness of marketing and performance campaigns. Cookies help us identify which pages are useful, where users experience friction, and how we can improve the Website’s speed, reliability, and structure."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Because WellsGroup operates with a systems engineering mindset, cookies also support performance measurement and attribution workflows that help us reduce technical blind spots and improve decision-making based on real user interactions rather than assumptions."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Types of Cookies We Use">
            <PolicyParagraph>
              {
                "Some cookies are strictly necessary for the Website to operate and cannot be disabled without affecting core functionality. These cookies support essential operations such as security, page navigation, and basic site features."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "We may also use performance and analytics cookies that allow us to measure website traffic, track page engagement, and understand how visitors interact with the Website. These cookies help us optimize content structure, site speed, and overall usability."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Functionality cookies may be used to remember choices you make, such as preferences or form inputs, in order to deliver a more consistent browsing experience."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "We may use marketing or advertising cookies (including attribution cookies) to measure the effectiveness of campaigns, understand which channels generate meaningful engagement, and support accurate reporting. These cookies may be used to reduce tracking loss caused by browser restrictions and to improve attribution integrity, including through server-side measurement approaches where applicable."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Server-Side Tracking and Attribution (Important Notice) ">
            <PolicyParagraph>
              {
                "WellsGroup may implement advanced analytics and attribution systems that include server-side tracking configurations (sometimes referred to as “server-side tagging” or “Conversion API-style tracking”). These systems are designed to improve the accuracy of measurement by transmitting event data from secure server environments rather than relying solely on browser-based cookies."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Where server-side measurement is used, we design systems to prioritize security, minimize unnecessary collection, and maintain disciplined control over data flows. Where required by law, we implement consent mechanisms and respect user choices regarding tracking and marketing cookies."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Third-Party Cookies ">
            <PolicyParagraph>
              {
                "Some cookies and tracking technologies used on our Website may be provided by third parties. These may include analytics platforms, advertising networks, CRM integrations, embedded tools, or security services. Third-party providers may collect information about your online activity over time and across different websites."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "WellsGroup does not control third-party cookies directly. The use of such cookies is governed by the privacy and cookie policies of the relevant third parties. We encourage you to review third-party policies if you would like more information about how they handle data."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="What Information Cookies Collect">
            <PolicyParagraph>
              {
                "Depending on the cookie type, cookies may collect information such as your device type, browser type, IP address, approximate location, referral source, pages visited, time spent on pages, and actions taken on the Website (such as button clicks or form interactions). Cookies generally do not collect sensitive personal information like payment details, passwords, or private communications."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "Where cookie data is linked to personally identifiable information (for example, if you submit a form and later return to the Website), it will be treated as personal information under our Privacy Policy."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Your Cookie Choices and Controls">
            <PolicyParagraph>
              {
                "You can manage or disable cookies at any time through your browser settings. Most browsers allow you to remove cookies, block all cookies, or block third-party cookies. If you disable cookies, parts of the Website may not function properly and certain features may become unavailable or less reliable."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "If our Website provides a cookie consent banner or preference center, you may also manage your cookie preferences through that tool. Where required by law, we will only use non-essential cookies after you have provided consent."
              }
            </PolicyParagraph>
            <PolicyParagraph>
              {
                "In addition, you may opt out of certain third-party analytics and advertising cookies using industry opt-out tools where available."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Do Not Track Signals">
            <PolicyParagraph>
              {
                "Some browsers offer a “Do Not Track” (“DNT”) setting. Because there is no consistent industry standard for responding to DNT signals, WellsGroup does not currently respond to DNT browser requests in a uniform way. However, we honor cookie preference selections where a consent tool is implemented, and we respect legally required opt-out mechanisms."
              }
            </PolicyParagraph>
          </PolicyBlock>

          <PolicyBlock heading="Updates to This Cookie Policy ">
            <PolicyParagraph>
              {
                "We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or our Website operations. When we update the policy, we will revise the “Last Updated” date at the top of this page. Your continued use of the Website after updates become effective indicates acceptance of the revised Cookie Policy."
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
