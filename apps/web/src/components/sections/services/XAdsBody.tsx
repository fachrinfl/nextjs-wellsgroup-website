/* eslint-disable @next/next/no-img-element */
/**
 * Twitter (X) Advertising body — Figma node 865:36862.
 *
 * Layout: 4 outer panels packing 7 sub-sections — structurally
 * identical to the LinkedIn / Facebook Advertising sister pages.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. Get Better Returns On Your Advertising Spend
 *         (image left + 4-paragraph body, NO CTA)
 *     A2. How WellsGroup Helps Brands Grow
 *         (heading-only-left + sub-headline + 3 gradient-check items
 *         + black CTA "Launch Targeted Twitter (X) Ads")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. What Is Twitter (X) Advertising? (heading-left + 2¶
 *         body-right, NO CTA)
 *     B2. Why Your Business Needs Twitter (X) Advertising Services
 *         (centered + 6 "Title → desc" gradient-check items 2×3 +
 *         gradient CTA "Get Started Today")
 *     B3. WellsGroup Twitter (X) Advertising Process
 *         (3 numbered cards 1×3 + gradient CTA "Book a Consultation")
 *  C. Light rounded panel B:
 *     C1. WellsGroup Twitter (X) Advertising Services
 *         (9 unnumbered cards 3×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Twitter (X)
 *     Advertising Services? (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup"). Card 2 title preserves the Figma's
 *     bare `Custom X Marketing Strategy` label (no `Twitter` prefix).
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Get Better Returns ==============

function GetBetterReturnsBlock() {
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
          <source src="/videos/x-ads-better-returns.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Get Better Returns On Your Advertising Spend
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Stop wasting budget on campaigns that only deliver vanity metrics. WellsGroup’s Twitter (X) advertising services transform every dollar you invest into meaningful engagement, qualified leads, and customer actions."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our strategies go beyond impressions — focusing on real outcomes such as brand awareness, high‑quality traffic, and measurable conversions. Each campaign is designed to deliver impactful, ROI‑driven results."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "We take a data‑driven approach, combining advanced targeting, continuous creative optimization, and actionable insights to ensure your ads resonate with the right audience at the right time."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Partner with WellsGroup and achieve a strong, sustainable return on ad spend (ROAS)."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. How WellsGroup Helps Brands Grow ==============

const helpsBrandsGrowItems: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Boost Impressions",
    body: "Refined targeting strategies and customer reviews that drive exponential reach.",
  },
  {
    title: "Increase Engagement",
    body: "Industry‑specific content schedules that amplify mentions and interactions.",
  },
  {
    title: "Improve CTR",
    body: "A/B tested campaigns that strengthen acquisition strategies and deliver measurable growth.",
  },
];

function HowWellsGroupHelpsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] whitespace-pre-wrap">
        {"How WellsGroup Helps \nBrands Grow"}
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"Scroll‑Stopping Ads That Encourage Clicks And Actions"}
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {helpsBrandsGrowItems.map((item) => (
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
        </div>
        <BlackCtaButton>Launch Targeted Twitter (X) Ads</BlackCtaButton>
      </div>
    </div>
  );
}

function XAdsLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <GetBetterReturnsBlock />
      <HowWellsGroupHelpsBlock />
    </section>
  );
}

// ============== B1. What Is Twitter (X) Advertising? ==============

function WhatIsXAdsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          What Is Twitter (X) Advertising?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          Build A Loyal, Engaged Following
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Twitter (X) remains the hub of trending conversations. With the right strategy, WellsGroup helps you leverage the platform to build long‑term customer relationships and positive word‑of‑mouth."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Our campaigns use diverse ad formats — image, video, text, polls, and carousels — combined with precise targeting and trending hashtags to generate buzz and engagement."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Why Your Business Needs Twitter (X) Advertising ==============

const whyBusinessNeedsXItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Broad Reach & Diverse Audience → Connect with niche groups and global markets simultaneously.",
      "Real‑Time Engagement → Respond instantly to inquiries, trending topics, and customer needs.",
      "Precise Targeting Options → Demographic, interest, and behavior‑based targeting to maximize relevance.",
    ],
    [
      "Engaging Ad Formats → Sponsored posts, carousels, and videos designed to capture attention.",
      "Influencer Connectivity → Collaborate with thought leaders to extend reach and credibility.",
      "Enhanced Customer Insights → Analyze sentiment and preferences to refine campaigns.",
    ],
  ] as const;

function WhyBusinessNeedsXBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs Twitter (X) Advertising Services
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-white text-center">
            Spark Conversations Around Your Brand
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            With millions of monetizable daily active users, Twitter (X) offers
            unmatched opportunities to grow your audience base. WellsGroup
            helps you leverage:
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-start w-full">
        {whyBusinessNeedsXItems.map((col, idx) => (
          <ul key={idx} className="flex flex-col flex-1 gap-[12px] items-start">
            {col.map((label) => (
              <li key={label} className="flex gap-[16px] items-start">
                <span className="pt-[4px]">
                  <GradientCheckIcon />
                </span>
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <GradientCtaButton darkSurface>Get Started Today</GradientCtaButton>
    </div>
  );
}

// ============== B3. Twitter (X) Advertising Process — 3 numbered cards ==============

const xProcessCards = [
  {
    number: "01",
    title: "Create",
    body: "Engaging ad copy and visuals crafted to capture attention.",
  },
  {
    number: "02",
    title: "Launch",
    body: "Full campaign setup, implementation, and management.",
  },
  {
    number: "03",
    title: "Optimize",
    body: "Real‑time monitoring and adjustments to maximize ROI.",
  },
] as const;

function XAdvertisingProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          WellsGroup Twitter (X) Advertising Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Launch Your Campaign In Three Easy Steps
        </p>
      </div>
      <div className="flex gap-[32px] items-stretch justify-center w-full">
        {xProcessCards.map((card) => (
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
      </div>
      <GradientCtaButton darkSurface>Book a Consultation</GradientCtaButton>
    </div>
  );
}

function XAdsDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhatIsXAdsBlock />
      <WhyBusinessNeedsXBlock />
      <XAdvertisingProcessBlock />
    </section>
  );
}

// ============== C. Twitter (X) Advertising Services — 9 cards 3×3 ==============

const xAdsServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Strategy Development",
    body: "Data‑driven ad strategies aligned with KPIs and objectives.",
  },
  {
    title: "Audience Targeting & Segmentation",
    body: "Custom audience profiles built from demographics and behaviors.",
  },
  {
    title: "Ad Copywriting ",
    body: "Compelling, action‑driven messaging optimized for engagement.",
  },
  {
    title: "Custom Ad Creative Development",
    body: "Eye‑catching visuals and videos tailored to brand guidelines.",
  },
  {
    title: "Budget Optimization",
    body: "Smart allocation strategies to maximize ROAS.",
  },
  {
    title: "Ad Retargeting ",
    body: "Re‑engage warm leads and nurture conversions.",
  },
  {
    title: "Ongoing Campaign Management",
    body: "Hands‑on monitoring and adjustments throughout the campaign.",
  },
  {
    title: "Performance Tracking & Reporting ",
    body: "Transparent insights into engagement, CTR, conversions, and ROI.",
  },
  {
    title: "A/B Testing",
    body: "Continuous testing of copy, visuals, and targeting for optimal results.",
  },
];

function XAdvertisingServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Twitter (X) Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {"End‑To‑End Solutions Tailored To Your Business Goals"}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {xAdsServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseX = [
  {
    number: "01",
    title: "Social Media Experts ",
    body: "Experienced specialists in organic and paid social media.",
  },
  {
    number: "02",
    title: "Custom X Marketing Strategy",
    body: "Tailored campaigns built around your brand identity and objectives.",
  },
  {
    number: "03",
    title: "Detailed Reporting ",
    body: "In‑depth analysis of engagement, growth, and ROI.",
  },
  {
    number: "04",
    title: "Dedicated Account Manager ",
    body: "Personalized support to oversee all campaign aspects.",
  },
  {
    number: "05",
    title: "Transparent Communication ",
    body: "Clear updates and honest reporting at every stage.",
  },
  {
    number: "06",
    title: "White Hat Tactics",
    body: "Ethical, sustainable strategies for long‑term success.",
  },
] as const;

function WhyChooseXAdsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Twitter (X) Advertising Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Exceed Your Goals Month Over Month\nPartnering with WellsGroup means gaining:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseX.slice(rowStart, rowStart + 3).map((card) => (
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

export function XAdsBody() {
  return (
    <>
      <XAdsLightBlockA />
      <XAdsDarkBlockB />
      <XAdvertisingServicesSection />
      <WhyChooseXAdsSection />
    </>
  );
}
