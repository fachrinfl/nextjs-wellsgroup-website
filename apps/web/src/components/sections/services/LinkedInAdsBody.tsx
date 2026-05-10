/* eslint-disable @next/next/no-img-element */
/**
 * LinkedIn Advertising body — Figma node 848:27405.
 *
 * Layout: 4 outer panels packing 7 sub-sections — structurally
 * identical to the Facebook Advertising sister page, with copy and a
 * few intro line counts swapped.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. Data‑Driven LinkedIn Ad Solutions That Successfully Convert
 *         (image left + 3-block body, NO CTA)
 *     A2. How WellsGroup Helps Brands Grow
 *         (heading-only-left + sub-headline + 3 gradient-check items
 *         + black CTA "Launch Facebook Ads" — preserved verbatim
 *         Figma copy bug, button reads "Facebook Ads" on a LinkedIn
 *         page)
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. What Is LinkedIn Advertising? (heading-left + body-right,
 *         NO CTA)
 *     B2. Why Your Business Needs LinkedIn Advertising Services
 *         (centered + 6 "Title → desc" gradient-check items 2×3 +
 *         gradient CTA "Run Targeted Campaigns")
 *     B3. WellsGroup LinkedIn Marketing Process
 *         (3 numbered cards 1×3 + gradient CTA "Book a Consultation")
 *  C. Light rounded panel B:
 *     C1. WellsGroup LinkedIn Advertising Services
 *         (9 unnumbered cards 3×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For LinkedIn Advertising
 *     (6 numbered cards 3×2 + gradient CTA "Partner With WellsGroup").
 *     Figma copy bug preserved: H2 omits the trailing `Services?`
 *     suffix that the Facebook sibling has.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Data‑Driven LinkedIn Ad Solutions ==============

function DataDrivenSolutionsBlock() {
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
          <source src="/videos/li-ads-data-driven.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          {"Data‑Driven LinkedIn Ad Solutions That Successfully Convert"}
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Build Strong Connections And Capture High‑Quality Leads With WellsGroup. Grow your network and strengthen both B2B and B2C relationships by targeting exactly the people who fit your ideal customer profile. WellsGroup delivers impact‑driven LinkedIn advertising services designed to generate measurable results."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "From crafting persuasive ad copy and compelling visuals to optimizing and monitoring campaign performance, our team ensures your brand reaches the most relevant audiences and keeps prospective leads engaged throughout the sales funnel."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "By leveraging LinkedIn’s advanced data insights, WellsGroup makes data‑driven campaign adjustments that position your business for long‑term success. Every campaign is designed to maximize ROI and deliver the most value for your investment."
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
        <BlackCtaButton>Launch LinkedIn Ads</BlackCtaButton>
      </div>
    </div>
  );
}

function LiAdsLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <DataDrivenSolutionsBlock />
      <HowWellsGroupHelpsBlock />
    </section>
  );
}

// ============== B1. What Is LinkedIn Advertising? ==============

function WhatIsLinkedInAdsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          What Is LinkedIn Advertising?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          Unlock The Benefits Of Precise Targeting
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "LinkedIn advertising is a paid solution that allows brands to promote products, services, or thought leadership through diverse ad formats. With advanced targeting options, WellsGroup ensures your campaigns reach decision‑makers, professionals, and high‑value accounts at the right time."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Why Your Business Needs LinkedIn Advertising Services ==============

const whyBusinessNeedsLiItems: ReadonlyArray<
  readonly [string, string, string]
> = [
  [
    "Audience Targeting → Reach professionals by job title, industry, seniority, and skills.",
    "Content Sharing & Engagement → Sponsored Content, InMail, and Text Ads to promote articles, jobs, or products.",
    "Advanced Analytics → Real‑time tracking of impressions, clicks, and conversions.",
  ],
  [
    "Event Promotion → Drive registrations and attendance for webinars, seminars, and conferences.",
    "B2B Marketing Opportunities → Position your brand as an authority and engage decision‑makers.",
    "Influence & Trust → Showcase thought leadership to build credibility and loyalty.",
  ],
] as const;

function WhyBusinessNeedsLiBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs LinkedIn Advertising Services
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-white text-center">
            Expand Your Reach Beyond Local Markets
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "WellsGroup helps you leverage LinkedIn’s customizable tools to achieve your campaign goals:"
            }
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-start w-full">
        {whyBusinessNeedsLiItems.map((col, idx) => (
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
      <GradientCtaButton darkSurface>Run Targeted Campaigns</GradientCtaButton>
    </div>
  );
}

// ============== B3. LinkedIn Marketing Process — 3 numbered cards ==============

const liProcessCards = [
  {
    number: "01",
    title: "Discovery & Strategy",
    body: "In‑depth analysis, audience segmentation, and tailored content calendar.",
  },
  {
    number: "02",
    title: "Creative Execution & Launch ",
    body: "Precise targeting and multiple ad variations to engage audiences at every stage.",
  },
  {
    number: "03",
    title: "Monitoring & Optimization",
    body: "Continuous adjustments, detailed reporting, and strategic recommendations.",
  },
] as const;

function LinkedInProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          WellsGroup LinkedIn Marketing Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Transform Your Business In 3 Easy Steps
        </p>
      </div>
      <div className="flex gap-[32px] items-stretch justify-center w-full">
        {liProcessCards.map((card) => (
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

function LiAdsDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhatIsLinkedInAdsBlock />
      <WhyBusinessNeedsLiBlock />
      <LinkedInProcessBlock />
    </section>
  );
}

// ============== C. WellsGroup LinkedIn Advertising Services — 9 cards 3×3 ==============

const liAdsServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Campaign Audits",
    body: "Comprehensive account and campaign reviews to uncover opportunities and performance gaps.",
  },
  {
    title: "Strategy Development ",
    body: "Tailored advertising plans aligned with your business goals and audience profiles.",
  },
  {
    title: "Ad Copywriting ",
    body: "Persuasive messaging with clear CTAs that drive conversions.",
  },
  {
    title: "Creative & Execution",
    body: "Eye‑catching visuals and seamless campaign deployment.",
  },
  {
    title: "A/B Testing ",
    body: "Continuous testing of copy, visuals, and targeting for optimal performance.",
  },
  {
    title: "Ad Management ",
    body: "End‑to‑end campaign oversight, optimization, and reporting.",
  },
  {
    title: "Video Production & Photography ",
    body: "High‑quality media assets that boost engagement and credibility.",
  },
  {
    title: "Retargeting ",
    body: "Personalized ads to re‑engage warm leads and nurture conversions.",
  },
  {
    title: "Analytics & Optimization ",
    body: "Real‑time monitoring and adjustments to maximize ROI.",
  },
];

function LinkedInServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup LinkedIn Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "Compelling, High‑Converting Ads That Resonate With Your Audience\nWellsGroup delivers LinkedIn advertising solutions that connect your brand with decision‑makers, professionals, \nand high‑value accounts. Every campaign is designed to generate measurable ROI and strengthen your position as an industry authority."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {liAdsServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseLi = [
  {
    number: "01",
    title: "Experienced Team",
    body: "Specialists with deep knowledge of LinkedIn’s evolving features and best practices.",
  },
  {
    number: "02",
    title: "Comprehensive Services",
    body: "End‑to‑end solutions including ad management, CRO, and organic marketing.",
  },
  {
    number: "03",
    title: "Industry Versatility",
    body: "Proven success across diverse sectors, from B2B technology to healthcare.",
  },
  {
    number: "04",
    title: "Transparent Partnership ",
    body: "Clear reporting, no hidden fees, and collaborative campaign management.",
  },
  {
    number: "05",
    title: "Dedicated Account Manager ",
    body: "Personalized support to keep campaigns aligned with growth strategies.",
  },
  {
    number: "06",
    title: "Flexible Budget Options",
    body: "Custom packages tailored to your goals, whether short‑term or long‑term.",
  },
] as const;

function WhyChooseLiAdsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor LinkedIn Advertising"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Drive Greater Impact And Success\nPartnering with WellsGroup means gaining:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseLi.slice(rowStart, rowStart + 3).map((card) => (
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
        <GradientCtaButton darkSurface>
          Partner With WellsGroup
        </GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function LinkedInAdsBody() {
  return (
    <>
      <LiAdsLightBlockA />
      <LiAdsDarkBlockB />
      <LinkedInServicesSection />
      <WhyChooseLiAdsSection />
    </>
  );
}
