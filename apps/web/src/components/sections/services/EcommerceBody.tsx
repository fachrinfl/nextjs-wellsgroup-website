/* eslint-disable @next/next/no-img-element */
/**
 * eCommerce Marketing body — Figma node 877:33281.
 *
 * Layout: 4 outer panels packing 6 sub-sections:
 *  A. Light rounded panel A (gap-100):
 *     A1. WellsGroup eCommerce Marketing Solutions That Drive Sales
 *         (image left + 4-paragraph body, NO CTA)
 *     A2. What Is eCommerce Digital Marketing And Why Do You Need It?
 *         (heading-left + 18px sub-paragraph / right body+5 gradient-
 *         check items+closing paragraph + black CTA
 *         "Unlock My Online Growth")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. Why Your Business Needs eCommerce Marketing (centered + 1¶
 *         intro + 9 `Title → desc` arrow items 3×3 + gradient CTA
 *         "Increase My Product Sales")
 *     B2. WellsGroup Proprietary Tools For High‑Impact eCommerce
 *         Marketing (centered 2-line H2 + 1¶ intro + 4 stat-style
 *         cards 1×4 (`w-[284px]` each) + gradient CTA
 *         "Boost My Online Sales")
 *  C. Light rounded panel B:
 *     C1. WellsGroup eCommerce Marketing Services (9 unnumbered cards
 *         3×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For eCommerce Digital
 *     Marketing Services (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup"). H2 omits `?`.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Solutions That Drive Sales ==============

function DriveSalesBlock() {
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
          <source src="/videos/ecommerce-solutions.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          WellsGroup eCommerce Marketing Solutions That Drive Sales
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Transform your online store into a nonstop lead‑generation engine that fuels growth around the clock."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup provides growth‑driven eCommerce marketing services for brands seeking a consistent stream of high‑quality traffic, leads, and revenue. We combine creative storytelling, technical expertise, and AI‑powered efficiency to deliver a holistic digital marketing strategy tailored for eCommerce businesses."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Whether you’re launching your first product or expanding into new markets, our solutions scale with your business at every stage of the journey."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Join the growing number of businesses that have achieved sustainable online success — choose WellsGroup today."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. What Is eCommerce Digital Marketing ==============

const whatIsItems: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Drive Qualified Traffic ",
    body: "Position your products in front of high‑intent buyers.",
  },
  {
    title: "Boost Conversions ",
    body: "Optimize every touchpoint to turn visitors into paying customers.",
  },
  {
    title: "Strengthen Brand Visibility ",
    body: "Stand out in crowded marketplaces with data‑driven campaigns.",
  },
  {
    title: "Scale Efficiently ",
    body: "Grow your customer base without increasing overhead.",
  },
  {
    title: "Gain Actionable Insights ",
    body: "Use real‑time analytics to refine strategies and maximize ROI.",
  },
];

function WhatIsEcommerceMarketingBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] whitespace-pre-wrap">
          {"What Is eCommerce Digital Marketing And Why Do You \nNeed It?"}
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          {
            "eCommerce digital marketing is the practice of using online strategies and platforms to attract, engage, and convert customers for your online store. Unlike traditional marketing, it leverages SEO, paid advertising, social media, content marketing, and conversion optimization to ensure your products reach the right audience at the right time."
          }
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With WellsGroup, eCommerce digital marketing becomes a growth engine for your business. We help you:"
            }
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {whatIsItems.map((item) => (
              <li key={item.title} className="flex gap-[16px] items-start">
                <span className="pt-[4px]">
                  <GradientCheckIcon />
                </span>
                <div className="flex flex-col flex-1 gap-[4px]">
                  <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                    {item.title}
                  </p>
                  <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "In today’s competitive digital landscape, relying solely on traditional sales channels is no longer enough. WellsGroup ensures your brand achieves sustainable growth, stronger customer loyalty, and measurable revenue impact through tailored eCommerce digital marketing solutions."
            }
          </p>
        </div>
        <BlackCtaButton>Unlock My Online Growth</BlackCtaButton>
      </div>
    </div>
  );
}

function EcommerceLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <DriveSalesBlock />
      <WhatIsEcommerceMarketingBlock />
    </section>
  );
}

// ============== B1. Why Your Business Needs eCommerce Marketing ==============

const whyBusinessNeedsEcomItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Enhanced Product Visibility → Optimized product pages and strategic ad placements.",
      "Strong Online Foundation → Integrated SEO, social media, and CRO strategies.",
      "Reduced Abandoned Carts → Email marketing and optimization to recover lost sales.",
    ],
    [
      "Increased Customer Base → Connect with millions of prospects worldwide.",
      "Business Efficiency → Streamlined operations through automation and analytics.",
      "No Wasteful Spending → Data‑driven insights for smarter budget allocation.",
    ],
    [
      "24/7 Revenue Generation → Consistent sales around the clock.",
      "Better Customer Insights → Real‑time data to enhance user experience.",
      "Personalized Shopping Experiences → Tailored campaigns that make each visitor feel valued.",
    ],
  ] as const;

function WhyBusinessNeedsEcomBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs eCommerce Marketing
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          {
            "Consumers are shopping online more than ever, and businesses that rely solely on traditional channels risk falling behind. WellsGroup’s growth‑driven eCommerce marketing ensures your brand stays competitive and profitable:"
          }
        </p>
      </div>
      <div className="flex gap-[12px] items-start w-full">
        {whyBusinessNeedsEcomItems.map((col, idx) => (
          <ul key={idx} className="flex flex-col flex-1 gap-[12px] items-start">
            {col.map((label) => (
              <li key={label} className="flex gap-[16px] items-center">
                <GradientCheckIcon />
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <GradientCtaButton darkSurface>Increase My Product Sales</GradientCtaButton>
    </div>
  );
}

// ============== B2. Proprietary Tools — 4 cards 1×4 ==============

const proprietaryTools = [
  {
    title: "WellsGroup Score",
    body: "Evaluates your site’s digital health and growth opportunities.",
  },
  {
    title: "WellsGroup Stats",
    body: "Real‑time reporting dashboard for campaign performance.",
  },
  {
    title: "Wells\nAI",
    body: "AI‑powered tools to connect your brand with high‑intent buyers.",
  },
  {
    title: "Wells\nLocal",
    body: "Automated reputation management and local marketing integration.",
  },
] as const;

function ProprietaryToolsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
          {"WellsGroup Proprietary Tools \nFor High‑Impact eCommerce Marketing"}
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[100px]">
          {
            "We invest in custom‑built technologies to maximize sales and customer loyalty:"
          }
        </p>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {proprietaryTools.map((card) => (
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
      <GradientCtaButton darkSurface>Boost My Online Sales</GradientCtaButton>
    </div>
  );
}

function EcommerceDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhyBusinessNeedsEcomBlock />
      <ProprietaryToolsBlock />
    </section>
  );
}

// ============== C. eCommerce Marketing Services — 9 cards 3×3 ==============

const ecommerceServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "eCommerce SEO ",
    body: "Drive high‑quality traffic and boost visibility.",
  },
  {
    title: "eCommerce Content Marketing ",
    body: "Strengthen brand voice with blogs, product guides, and social content.",
  },
  {
    title: "eCommerce PPC Management ",
    body: "Acquire qualified traffic through paid ads and remarketing.",
  },
  {
    title: "eCommerce Web Design",
    body: "Optimize UX with clean navigation and conversion‑focused layouts.",
  },
  {
    title: "Shopify SEO ",
    body: "Comprehensive audits, keyword research, and optimization.",
  },
  {
    title: "Shopify Web Design",
    body: "Custom themes to showcase your unique value proposition.",
  },
  {
    title: "Social Media Marketing ",
    body: "Organic and paid strategies to boost engagement.",
  },
  {
    title: "Amazon Marketing ",
    body: "Optimize product pages and leverage AMS for revenue growth.",
  },
  {
    title: "Walmart Marketplace Integration",
    body: "Build catalogs, sponsored ads, and maximize conversions.",
  },
];

function EcommerceServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup eCommerce Marketing Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[100px]">
            Increase customer loyalty and improve conversion rates with our
            tailored solutions:
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {ecommerceServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseEcom = [
  {
    number: "01",
    title: "Cross‑Industry Experience ",
    body: "Expertise across fashion, electronics, health, and more.",
  },
  {
    number: "02",
    title: "Affordable eCommerce Services",
    body: "Transparent pricing for businesses of all sizes.",
  },
  {
    number: "03",
    title: "No Long‑Term Contracts",
    body: "Flexible terms, loyalty earned through results.",
  },
  {
    number: "04",
    title: "Transparent Reporting ",
    body: "Clear insights into campaign performance.",
  },
  {
    number: "05",
    title: "eCommerce Marketing Experts ",
    body: "Certified professionals across SEO, PPC, social, and automation.",
  },
  {
    number: "06",
    title: "Human‑Driven AI",
    body: "Combining automation with human expertise for reliable outcomes.",
  },
] as const;

function WhyChooseEcommerceSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full px-[100px]">
            {"Why Choose WellsGroup \nFor eCommerce Digital Marketing Services"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "WellsGroup is a results‑driven partner dedicated to helping online retailers build profitable, scalable businesses:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseEcom.slice(rowStart, rowStart + 3).map((card) => (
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

export function EcommerceBody() {
  return (
    <>
      <EcommerceLightBlockA />
      <EcommerceDarkBlockB />
      <EcommerceServicesSection />
      <WhyChooseEcommerceSection />
    </>
  );
}
