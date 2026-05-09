/**
 * Franchise PPC Marketing body — Figma node 815:46711.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Are Your Franchise PPC Efforts Driving Favorable Results?
 *         (looping video left + intro + bold "Risks Of Poor Franchise
 *         PPC Management" sub-heading + 3 gradient-check `→` bullets +
 *         closing line right, no CTA)
 *     A2. What Is Franchise PPC Advertising And How Does It Work?
 *         (heading-left / 1 paragraph + black CTA right)
 *  B. Dark FULL-BLEED panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. How Does Franchise PPC Marketing Work? (centered H2 + 1
 *         intro paragraph, no cards, no CTA)
 *     B2. Types Of Franchise PPC Ads (sub-heading + 9 numbered cards
 *         3×3 with gap-32 between cards + gradient CTA)
 *  C. Light rounded — WellsGroup Franchise PPC Services (centered 2-
 *     line intro + 12 unnumbered cards 4×3 + black CTA)
 *  D. Dark rounded — Why Choose For Franchise PPC Services? (centered
 *     2-line sub + 6 numbered cards 3×2 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Are Your Franchise PPC Efforts Driving Favorable Results? ==============

const franchisePpcRiskBullets = [
  "Inconsistent Messaging → Confusion and loss of trust from potential customers.",
  "Overlapping Ad Spend → Wasted budget and negative ROI.",
  "Missed Opportunities → Failure to reach prospects at critical decision moments.",
] as const;

function ArePpcEffortsBlock() {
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
          <source src="/videos/franchise-ppc-efforts.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Are Your Franchise PPC Efforts Driving Favorable Results?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "The success of a franchise depends on reaching the right audience, at the right time, with the right message across every location. Yet with so many moving parts, disjointed PPC management often leads to wasted budgets, inconsistent messaging, and stalled growth."
          }
        </p>
        <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#333]">
          The Risks Of Poor Franchise PPC Management
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {franchisePpcRiskBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-start w-full">
              <div className="block shrink-0 pt-[3px]">
                <GradientCheckIcon />
              </div>
              <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </p>
            </li>
          ))}
        </ul>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Don’t let poor PPC management hold your franchise back. Partner with WellsGroup — a proven franchise PPC agency — to dominate search results, social platforms, and digital channels with campaigns tailored to each location."
          }
        </p>
      </div>
    </div>
  );
}

// ============== A2. What Is Franchise PPC Advertising And How Does It Work? ==============

function WhatIsFranchisePpcBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        What Is Franchise PPC Advertising And How Does It Work?
      </h2>
      <div className="flex flex-col flex-1 gap-[32px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Franchise PPC is a paid advertising strategy designed for multi‑location businesses to drive consistent traffic and conversions at scale. Unlike localized PPC, franchise campaigns manage multiple keywords, ad groups, and audiences across regions. WellsGroup leverages this complexity to maximize visibility and deliver high‑quality leads for every franchise location."
          }
        </p>
        <BlackCtaButton>Boost My PPC Efforts</BlackCtaButton>
      </div>
    </div>
  );
}

function FranchisePpcLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <ArePpcEffortsBlock />
      <WhatIsFranchisePpcBlock />
    </section>
  );
}

// ============== B1. How Does Franchise PPC Marketing Work? ==============

function HowDoesFranchisePpcWorkBlock() {
  return (
    <div className="flex flex-col gap-[24px] items-center max-w-[1280px] w-full px-[80px] text-center">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
        How Does Franchise PPC Marketing Work?
      </h2>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
        {
          "Advertisers bid on relevant keywords, and ads appear at the top of search results, across websites, or on social platforms. The difference for franchises lies in scale — managing campaigns across multiple locations with tailored targeting. WellsGroup specializes in multi‑location PPC, ensuring each branch benefits from optimized campaigns that drive conversions."
        }
      </p>
    </div>
  );
}

// ============== B2. Types Of Franchise PPC Ads ==============

const franchisePpcAdTypes = [
  {
    number: "01",
    title: "Search Ads",
    body: "Appear at the top of SERPs for time‑sensitive promotions.",
  },
  {
    number: "02",
    title: "Display Ads",
    body: "Banner ads with images or video to build awareness.",
  },
  {
    number: "03",
    title: "Social Media Ads",
    body: "Target demographics on Meta, Instagram, LinkedIn, and X.",
  },
  {
    number: "04",
    title: "Remarketing Ads",
    body: "Re‑engage visitors who didn’t convert.",
  },
  {
    number: "05",
    title: "Google Shopping Ads",
    body: "Showcase products with images, reviews, and pricing.",
  },
  {
    number: "06",
    title: "In‑Stream Ads",
    body: "YouTube video ads to boost engagement.",
  },
  {
    number: "07",
    title: "Amazon PPC Ads",
    body: "Sponsored product and brand ads for eCommerce.",
  },
  {
    number: "08",
    title: "Gmail Sponsored Promotions",
    body: "Ads inside Gmail inboxes for direct reach.",
  },
  {
    number: "09",
    title: "Local Service Ads",
    body: "Pay‑per‑lead ads for service‑based franchises.",
  },
] as const;

function TypesOfFranchisePpcAdsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[80px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Types Of Franchise PPC Ads
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Expand Reach With Multi‑Channel Paid Campaigns
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3, 6].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {franchisePpcAdTypes.slice(rowStart, rowStart + 3).map((card) => (
              <article
                key={card.number}
                className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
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
      <GradientCtaButton darkSurface>Expand Your Market Reach</GradientCtaButton>
    </div>
  );
}

function FranchisePpcDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <HowDoesFranchisePpcWorkBlock />
      <TypesOfFranchisePpcAdsBlock />
    </section>
  );
}

// ============== C. WellsGroup Franchise PPC Services ==============

const franchisePpcServices = [
  {
    title: "Keyword Research & Analysis",
    body: "Identify high‑value search terms and refine targeting.",
  },
  {
    title: "Landing Page Optimization",
    body: "Persuasive copy, clear CTAs, and seamless UX.",
  },
  {
    title: "Franchise PPC Ad Management",
    body: "End‑to‑end campaign setup, monitoring, and optimization.",
  },
  {
    title: "Search Advertising",
    body: "Top placement in local and national search results.",
  },
  {
    title: "Google & Bing Ads Management",
    body: "Optimize campaigns across major search engines.",
  },
  {
    title: "Social Media Advertising",
    body: "Engage audiences on Meta, LinkedIn, Instagram, and X.",
  },
  {
    title: "Nextdoor Advertising",
    body: "Hyper‑local campaigns to connect with communities.",
  },
  {
    title: "Remarketing Campaigns",
    body: "Re‑engage past visitors and convert high‑value leads.",
  },
  {
    title: "Amazon Marketing",
    body: "Boost product visibility and sales on Amazon.",
  },
  {
    title: "YouTube Advertising",
    body: "Memorable video campaigns with advanced targeting.",
  },
  {
    title: "eCommerce Marketing",
    body: "Drive online sales with shoppable ads and product listings.",
  },
  {
    title: "Ads A/B Split Testing",
    body: "Optimize ad variations for maximum performance.",
  },
] as const;

function FranchisePpcServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Franchise PPC Services
          </h2>
          <div className="flex flex-col items-center w-full px-[100px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "At WellsGroup, we design PPC strategies that help franchises capture qualified leads and maximize ROI across multiple locations."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "Our services combine technical expertise with creative execution to ensure every campaign delivers measurable outcomes."
              }
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {franchisePpcServices.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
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

// ============== D. Why Choose WellsGroup For Franchise PPC Services? ==============

const whyChooseFranchisePpc = [
  {
    number: "01",
    title: "Campaign Optimization & Reporting",
    body: "Transparent insights with real‑time analytics.",
  },
  {
    number: "02",
    title: "In‑Depth PPC Audits",
    body: "Identify opportunities and refine strategies.",
  },
  {
    number: "03",
    title: "Client‑First Approach",
    body: "Tailored solutions aligned with your business goals.",
  },
  {
    number: "04",
    title: "Creative Copywriting",
    body: "Persuasive ad copy that resonates with audiences.",
  },
  {
    number: "05",
    title: "Omnichannel Advertising",
    body: "Seamless campaigns across search, social, and eCommerce.",
  },
  {
    number: "06",
    title: "Extensive Market Research",
    body: "Data‑driven insights to outpace competitors.",
  },
] as const;

function WhyChooseFranchisePpcSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For Franchise PPC Services?
          </h2>
          <div className="flex flex-col items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              {
                "Partnering with WellsGroup means working with a team that understands the complexity of franchise PPC."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              {
                "We deliver campaigns that balance local customization with brand consistency, ensuring every location benefits from measurable growth."
              }
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseFranchisePpc.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.number}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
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

export function FranchisePpcBody() {
  return (
    <>
      <FranchisePpcLightBlockA />
      <FranchisePpcDarkBlockB />
      <FranchisePpcServicesSection />
      <WhyChooseFranchisePpcSection />
    </>
  );
}
