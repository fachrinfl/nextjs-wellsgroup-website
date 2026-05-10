/* eslint-disable @next/next/no-img-element */
/**
 * eCommerce PPC body — Figma node 880:49410.
 *
 * Layout: 4 outer panels packing 6 sub-sections.
 *
 *  A. Light rounded panel A (gap-100) wraps THREE sub-blocks:
 *     A1. Reach Shoppers Ready To Buy Today (image left + 2-line H2
 *         + 3-paragraph body, NO CTA)
 *     A2. An eCommerce Advertising Agency That Delivers Results
 *         (heading-only-left + single-paragraph body-right +
 *         black CTA "Drive More Sales Today")
 *     A3. WellsGroup Proprietary Tools For Efficient PPC Management
 *         (centered 2-line H2 + 1¶ intro + 4 stat-style cards 1×4
 *         (`w-[284px]` each) + black CTA
 *         "Scale My eCommerce Sales") — NESTED on light panel; cards
 *         use dark `bg-[#333]` Fin styling against the light bg.
 *  B. Dark FULL-WIDTH non-rounded band (single sub-block):
 *     B1. Why Your Business Needs eCommerce PPC Marketing
 *         (centered + 2-line intro + 6 plain title+desc cards 2×3 +
 *         gradient CTA "Convert More Shoppers")
 *  C. Light rounded panel B:
 *     C1. WellsGroup eCommerce Advertising Services (12 unnumbered
 *         cards 4×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Your Trusted eCommerce
 *     Advertising Agency (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup"). H2 is 2-line; preserves U+2011 in
 *     several card titles and `Cost‑efficient` in card 3 desc.
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Reach Shoppers Ready To Buy Today ==============

function ReachShoppersBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="bg-[#100a08] h-[400px] flex-1 rounded-bl-[48px] rounded-tr-[48px] overflow-hidden">
        <video
          className="block size-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/videos/ecommerce-ppc-buy-today.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] whitespace-pre-wrap">
          {"Reach Shoppers Ready \nTo Buy Today"}
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Give your store instant visibility on the platforms your customers trust and increase product sales with WellsGroup’s strategic eCommerce PPC campaigns."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our PPC specialists design campaigns that target shoppers with clear buying intent. Through focused keyword strategies, optimized product feeds, smart bidding tactics, and continuous testing, WellsGroup helps you maximize conversions while keeping ad spend efficient."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Stay competitive in fast‑moving marketplaces with results‑driven eCommerce PPC management."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. Delivers Results ==============

function DeliversResultsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
        An eCommerce Advertising Agency That Delivers Results
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Generate high‑intent traffic and steady conversions with WellsGroup’s PPC expertise. Whether you’re a startup or an established brand, our campaigns combine effective products with conversion‑focused advertising strategies to boost revenue."
          }
        </p>
        <BlackCtaButton>Drive More Sales Today</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A3. Proprietary Tools — 4 cards 1×4 (nested on light) ==============

const ppcProprietaryTools = [
  {
    title: "WellsGroup Score",
    body: "Evaluates 150+ factors to highlight strengths and uncover growth opportunities.",
  },
  {
    title: "WellsGroup Stats",
    body: "Real‑time analytics dashboard for clicks, conversions, and cost efficiency.",
  },
  {
    title: "Wells\nAI",
    body: "AI‑powered insights to boost visibility in AI search platforms.",
  },
  {
    title: "Wells\nLocal",
    body: "Automate local marketing and reputation management.",
  },
] as const;

function ProprietaryToolsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center whitespace-pre-wrap w-full">
          {"WellsGroup Proprietary Tools \nFor Efficient PPC Management"}
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[100px]">
          {
            "Gain a competitive advantage with WellsGroup’s exclusive technology designed to support smarter campaign management:"
          }
        </p>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {ppcProprietaryTools.map((card) => (
          <article
            key={card.title}
            className="bg-[#333] flex flex-col gap-[12px] items-start p-[25px] rounded-[32px] self-stretch w-[284px]"
          >
            <h3 className="font-display font-extrabold leading-[1.2] text-[36px] text-white whitespace-pre-wrap">
              {card.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
              {card.body}
            </p>
          </article>
        ))}
      </div>
      <BlackCtaButton>Scale My eCommerce Sales</BlackCtaButton>
    </div>
  );
}

function EcommercePpcLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <ReachShoppersBlock />
      <DeliversResultsBlock />
      <ProprietaryToolsBlock />
    </section>
  );
}

// ============== B. Why Your Business Needs eCommerce PPC Marketing ==============

const whyBusinessPpcCards: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Instant Visibility",
    body: "Position your products above competitors with Google Shopping.",
  },
  {
    title: "Precise Targeting",
    body: "Reach buyers based on keywords, interests, and purchase intent.",
  },
  {
    title: "Full Budget Control",
    body: "Flexible ad spend with scalable campaigns.",
  },
  {
    title: "Improved Product Sales ",
    body: "Boost visibility and drive qualified traffic.",
  },
  {
    title: "Clear, Measurable Returns",
    body: "Transparent analytics to track ROI.",
  },
  {
    title: "Rapid Traction For Limited‑Time Offers",
    body: "Promote flash sales and seasonal deals instantly.",
  },
];

function WhyBusinessNeedsPpcSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
            Why Your Business Needs eCommerce PPC Marketing
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[100px] whitespace-pre-wrap">
            {
              "Bring shoppers straight to your product pages with WellsGroup’s PPC solutions. In crowded marketplaces, \nvisibility is everything. Our PPC strategies deliver:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyBusinessPpcCards.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
                >
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                    {card.body}
                  </p>
                </article>
              ))}
            </li>
          ))}
        </ul>
        <GradientCtaButton darkSurface>Convert More Shoppers</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. eCommerce Advertising Services — 12 cards 4×3 ==============

const ppcServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Keyword Research & Optimization ",
    body: "Identify high‑performing search terms and niche keywords to capture qualified leads.",
  },
  {
    title: "eCommerce SEO",
    body: "Align PPC with SEO insights to boost visibility and organic growth.",
  },
  {
    title: "Landing Page Conversion ",
    body: "Create tailored landing pages that drive higher engagement and conversions.",
  },
  {
    title: "eCommerce PPC Management",
    body: "End‑to‑end campaign setup, bidding, and optimization for maximum ROI.",
  },
  {
    title: "Paid Advertising ",
    body: "Data‑driven ad strategies to expand reach at lower costs.",
  },
  {
    title: "eCommerce Web Design",
    body: "Optimize checkout flows, UX, and conversion tracking.",
  },
  {
    title: "eCommerce Remarketing ",
    body: "Re‑engage past visitors and recover abandoned carts.",
  },
  {
    title: "Google Shopping Ads Optimization ",
    body: "Refine bidding strategies to maximize product visibility.",
  },
  {
    title: "Google Showcase Shopping Ads Management ",
    body: "Expand brand discovery with Showcase Shopping campaigns.",
  },
  {
    title: "Ads A/B Split Testing ",
    body: "Test ad variations and landing elements to identify top performers.",
  },
  {
    title: "Conversion Rate Optimization ",
    body: "Data‑driven CRO practices to boost click‑through and conversion rates.",
  },
  {
    title: "Social Media Advertising ",
    body: "Launch targeted ads and campaigns across major social platforms.",
  },
];

function PpcAdvertisingServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup eCommerce Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[100px]">
            {
              "Drive targeted traffic and earn long‑term customers with WellsGroup’s PPC solutions. Our services are designed to maximize visibility, optimize conversions, and deliver measurable ROI:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {ppcServices.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
                >
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                    {card.body}
                  </p>
                </article>
              ))}
            </li>
          ))}
        </ul>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup ==============

const whyChoosePpc = [
  {
    number: "01",
    title: "Data‑Driven Marketing Approach",
    body: "Campaigns guided by performance analytics.",
  },
  {
    number: "02",
    title: "No Long‑Term Commitment ",
    body: "Flexible terms with full control over your campaigns.",
  },
  {
    number: "03",
    title: "Affordable eCommerce Marketing ",
    body: "Cost‑efficient solutions for businesses of all sizes.",
  },
  {
    number: "04",
    title: "Technical Expertise ",
    body: "Advanced knowledge of product feeds, ad frameworks, and dynamic inventory syncs.",
  },
  {
    number: "05",
    title: "Google‑Certified Professionals ",
    body: "Specialists who stay ahead of platform changes and best practices.",
  },
  {
    number: "06",
    title: "Human‑Driven AI ",
    body: "Combining automation with expert oversight for smarter decisions.",
  },
] as const;

function WhyChoosePpcSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Your Trusted eCommerce Advertising Agency"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "Build a predictable, scalable flow of sales with WellsGroup’s PPC management. We offer:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChoosePpc.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.number}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
                >
                  <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                    {card.number}
                  </span>
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                    {card.body}
                  </p>
                </article>
              ))}
            </li>
          ))}
        </ul>
        <GradientCtaButton darkSurface>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function EcommercePpcBody() {
  return (
    <>
      <EcommercePpcLightBlockA />
      <WhyBusinessNeedsPpcSection />
      <PpcAdvertisingServicesSection />
      <WhyChoosePpcSection />
    </>
  );
}
