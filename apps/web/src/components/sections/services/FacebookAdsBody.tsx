/* eslint-disable @next/next/no-img-element */
/**
 * Facebook Advertising body — Figma node 838:74312.
 *
 * Layout: 4 outer panels packing 7 sub-sections:
 *  A. Light rounded panel A (gap-100):
 *     A1. Run Targeted Campaigns And Achieve Measurable Results
 *         (image left + heading + 3-paragraph body, NO CTA)
 *     A2. How WellsGroup Helps Brands Grow
 *         (heading-only-left + sub-headline + 3 gradient-check
 *         items with bold/regular 2-line text + black CTA
 *         "Launch Facebook Ads")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. What Is Facebook Advertising? (heading-left + body-right,
 *         NO CTA)
 *     B2. Why Your Business Needs Facebook Advertising
 *         (centered + 6 "Title → desc" gradient-check items 2×3 +
 *         gradient CTA "Get Started Today")
 *     B3. WellsGroup Facebook Advertising Process
 *         (3 numbered cards 1×3 + gradient CTA "Book a Consultation")
 *  C. Light rounded panel B:
 *     C1. WellsGroup Facebook Advertising Services
 *         (9 unnumbered cards 3×3 + black CTA "Get My Free Proposal")
 *         Cards 7 (Video Production & Photography) and 8 (Retargeting)
 *         share the same description in Figma — preserved verbatim
 *         pending an editorial fix.
 *  D. Dark rounded — Why Choose WellsGroup For Facebook Advertising
 *     Services? (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup")
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Run Targeted Campaigns ==============

function RunTargetedCampaignsBlock() {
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
          <source src="/videos/fb-ads-targeted.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Run Targeted Campaigns And Achieve Measurable Results
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Are your Facebook ads failing to convert? Stop wasting resources on campaigns that promise results but don’t deliver. WellsGroup’s data‑driven Facebook advertising services are built to strengthen lead generation and drive consistent revenue growth."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our social media experts conduct comprehensive audits to uncover trends, insights, and opportunities for improvement. By analyzing what worked and what didn’t, we design ads that effectively engage prospects at every stage of the buyer’s journey."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Partner with WellsGroup and confidently scale your advertising efforts to achieve the success you’ve always envisioned."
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
    title: "Boost Engagement",
    body: "Full‑funnel strategies that increase clicks, conversions, and brand interactions.",
  },
  {
    title: "Drive Targeted Leads ",
    body: "Strategic campaigns with polls, themed content, and advanced targeting.",
  },
  {
    title: "Scale Reach",
    body: "Video views, store location ads, and engagement campaigns that generate millions of impressions.",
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
            {"Results‑Driven Strategies For Real Impact"}
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {helpsBrandsGrowItems.map((item) => (
              <li
                key={item.title}
                className="flex gap-[16px] items-start"
              >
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
        <BlackCtaButton>Launch Facebook Ads</BlackCtaButton>
      </div>
    </div>
  );
}

function FbAdsLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <RunTargetedCampaignsBlock />
      <HowWellsGroupHelpsBlock />
    </section>
  );
}

// ============== B1. What Is Facebook Advertising? ==============

function WhatIsFacebookAdsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          What Is Facebook Advertising?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          Reach The Right People With The Right Message
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Facebook advertising promotes products, services, or brands across Facebook, Instagram, and Messenger. With diverse ad formats — video, carousel, image, and text — and powerful targeting, WellsGroup ensures your campaigns reach high‑potential customers based on demographics, interests, behaviors, and location."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Why Your Business Needs Facebook Advertising ==============

const whyBusinessNeedsFbItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Extensive Reach → Instantly access the world’s largest social media platform and connect with prospects at every stage of the buying journey.",
      "Flexible Budgeting → Set maximum spend and achieve more reach at lower costs compared to traditional advertising.",
      "Precise Targeting → Focus ad spend on high‑potential customers using lookalike audiences and advanced segmentation.",
    ],
    [
      "Detailed Analytics → Track performance in real‑time and optimize campaigns for stronger ROI.",
      "Ease Of Use → Quickly launch and manage campaigns with streamlined tools and expert support.",
      "Advanced Automation → Schedule posts, automate placements, and adjust budgets in real‑time for maximum efficiency.",
    ],
  ] as const;

function WhyBusinessNeedsFbBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs Facebook Advertising
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-white text-center">
            Boost Brand Recognition And Ramp Up Sales With WellsGroup
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {
              "With billions of monthly active users, Facebook offers unmatched opportunities to connect with your audience. \nWellsGroup helps you leverage the platform’s advanced targeting and diverse \nad formats to deliver meaningful, measurable results."
            }
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-start w-full">
        {whyBusinessNeedsFbItems.map((col, idx) => (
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

// ============== B3. WellsGroup Facebook Advertising Process — 3 numbered cards ==============

const fbProcessCards = [
  {
    number: "01",
    title: "Create",
    body: "Develop conversion‑focused ad strategies aligned with brand voice, budget, and objectives.",
  },
  {
    number: "02",
    title: "Promote",
    body: "Implement targeted promotion strategies using advanced audience targeting.",
  },
  {
    number: "03",
    title: "Delight ",
    body: "Build memorable experiences that turn followers into loyal advocates.",
  },
] as const;

function FacebookProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          WellsGroup Facebook Advertising Process
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {"Get More Followers And Engagement With Done‑For‑You Marketing"}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {"Our proven three‑step process ensures campaigns deliver consistent ROI:"}
          </p>
        </div>
      </div>
      <div className="flex gap-[32px] items-stretch justify-center w-full">
        {fbProcessCards.map((card) => (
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

function FbAdsDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhatIsFacebookAdsBlock />
      <WhyBusinessNeedsFbBlock />
      <FacebookProcessBlock />
    </section>
  );
}

// ============== C. WellsGroup Facebook Advertising Services — 9 cards 3×3 ==============

// Card 7 (Video Production & Photography) and Card 8 (Retargeting) share
// the same description in Figma — preserved verbatim pending an editorial fix.
const fbAdsServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Data Analysis ",
    body: "In‑depth audits of performance data, competitor strategies, and industry benchmarks to uncover opportunities.",
  },
  {
    title: "Audience Targeting",
    body: "Advanced segmentation using demographics, interests, and behaviors to reach high‑potential customers.",
  },
  {
    title: "Ad Design & Creative Strategy ",
    body: "Scroll‑stopping visuals and persuasive content tailored to campaign objectives.",
  },
  {
    title: "Campaign Monitoring",
    body: "Real‑time tracking and optimization to maximize ROI.",
  },
  {
    title: "Ad Copywriting ",
    body: "Compelling messaging tested and refined for higher engagement and conversions.",
  },
  {
    title: "Landing Page Creation",
    body: "Mobile‑optimized, conversion‑driven pages with clear CTAs.",
  },
  {
    title: "Video Production & Photography ",
    body: "Custom audience segments to re‑engage prospects and drive them to complete their journey.",
  },
  {
    title: "Retargeting ",
    body: "Custom audience segments to re‑engage prospects and drive them to complete their journey.",
  },
  {
    title: "A/B Testing",
    body: "Multiple ad variations tested to identify the most profitable strategies.",
  },
];

function FacebookServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Facebook Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "Transform Clicks Into Customers\nWellsGroup delivers conversion‑focused Facebook advertising solutions that turn engagement into measurable growth."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {fbAdsServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseFbAds = [
  {
    number: "01",
    title: "Data‑Driven Approach ",
    body: "Advanced tracking and analytics to maximize ROI.",
  },
  {
    number: "02",
    title: "Social Media Expertise ",
    body: "Decades of experience in paid advertising and platform optimization.",
  },
  {
    number: "03",
    title: "Customized Strategies",
    body: "Tailored campaigns built around your business goals and audience.",
  },
  {
    number: "04",
    title: "Creative Excellence",
    body: "Unique, innovative ad designs that stand out and drive action.",
  },
  {
    number: "05",
    title: "Transparent Reporting",
    body: "Clear insights into performance, spend, and ROI with actionable recommendations.",
  },
  {
    number: "06",
    title: "Comprehensive Solutions ",
    body: "Beyond Facebook ads, WellsGroup provides SEO, social media marketing, and CRO support.",
  },
] as const;

function WhyChooseFbAdsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Facebook Advertising Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Boost Campaign Performance With Better Ad Management\nPartnering with WellsGroup means gaining:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseFbAds.slice(rowStart, rowStart + 3).map((card) => (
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

export function FacebookAdsBody() {
  return (
    <>
      <FbAdsLightBlockA />
      <FbAdsDarkBlockB />
      <FacebookServicesSection />
      <WhyChooseFbAdsSection />
    </>
  );
}
