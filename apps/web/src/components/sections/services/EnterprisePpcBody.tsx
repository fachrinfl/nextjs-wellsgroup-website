/**
 * Enterprise PPC Marketing body — Figma node 816:51978.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Elevate Your Brand With Enterprise-Level PPC Management
 *         (looping video left + intro lead line + 2 paragraphs right,
 *         no CTA, no bullets)
 *     A2. What Is Enterprise PPC Advertising And How Does It Work?
 *         (heading-left / 1 paragraph + black CTA right)
 *         — copy fixed from the Figma "Franchise" CMS-leftover bug
 *  B. Dark FULL-BLEED panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. SEO vs. PPC For Enterprise Businesses (centered H2 + 2-card
 *         grey/dark comparison + closing combination line w/ → arrow)
 *     B2. Types Of Enterprise PPC Ads (sub-heading + 9 numbered cards
 *         3×3 with gap-32 between cards + gradient CTA)
 *  C. Light rounded — WellsGroup Enterprise PPC Services (centered 2-
 *     line intro + 12 unnumbered cards 4×3 + black CTA)
 *  D. Dark rounded — Why Choose For Enterprise PPC Services? (centered
 *     2-line sub + 9 numbered cards 3×3 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Elevate Your Brand With Enterprise-Level PPC Management ==============

function ElevateBrandBlock() {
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
          <source src="/videos/enterprise-ppc-elevate.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Elevate Your Brand With Enterprise‑Level PPC Management
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Turn Large‑Scale Campaigns Into Predictable Growth
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Struggling to generate qualified leads and expand your customer base in a saturated market? WellsGroup helps enterprises occupy prime digital real estate across search results and social platforms with enterprise PPC management."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our success formula is built on a strategic, data‑driven methodology that places your ads directly in front of high‑converting leads — maximizing ROI, profitability, and long‑term growth."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. What Is Enterprise PPC Advertising And How Does It Work? ==============

function WhatIsEnterprisePpcBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        What Is Enterprise PPC Advertising And How Does It Work?
      </h2>
      <div className="flex flex-col flex-1 gap-[32px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Enterprise PPC is a paid advertising strategy designed for multi‑location businesses to drive consistent traffic and conversions at scale. Unlike localized PPC, enterprise campaigns manage multiple keywords, ad groups, and audiences across regions. WellsGroup leverages this complexity to maximize visibility and deliver high‑quality leads for every enterprise location."
          }
        </p>
        <BlackCtaButton>Boost My PPC Efforts</BlackCtaButton>
      </div>
    </div>
  );
}

function EnterprisePpcLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <ElevateBrandBlock />
      <WhatIsEnterprisePpcBlock />
    </section>
  );
}

// ============== B1. SEO vs. PPC For Enterprise Businesses ==============

function SeoVsPpcEnterpriseBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full px-[48px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
        SEO vs. PPC For Enterprise Businesses
      </h2>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        <article className="bg-[#a0a7b8] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
            SEARCH ENGINE OPTIMIZATION (SEO)
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1]">
            {
              "Long‑term benefits, cost‑effective, builds trust, but takes 3–6 months to show results."
            }
          </p>
        </article>
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
            PAY-PER-CLICK (PPC) ADVERTISING
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Immediate visibility, precise targeting, flexible budgeting, and measurable outcomes."
            }
          </p>
        </article>
      </div>
      <p className="font-sans leading-[1.6] text-[16px] text-center px-[120px]">
        <span className="font-bold text-white">SEO + PPC </span>
        <span className="font-normal text-[#a0a7b8]">
          {
            "→ The winning combination: SEO builds long‑term presence, PPC delivers instant traction."
          }
        </span>
      </p>
    </div>
  );
}

// ============== B2. Types Of Enterprise PPC Ads ==============

const enterprisePpcAdTypes = [
  {
    number: "01",
    title: "Search Ads",
    body: "Text‑based ads at the top of SERPs, ideal for quick conversions and short sales cycles.",
  },
  {
    number: "02",
    title: "Display Ads",
    body: "Banner ads with text, images, and URLs to build awareness across 90% of internet users.",
  },
  {
    number: "03",
    title: "Social Media Ads",
    body: "Advanced targeting on Meta, LinkedIn, Instagram, and X to reach specific demographics.",
  },
  {
    number: "04",
    title: "Remarketing Ads",
    body: "Re‑engage users who previously visited your site and encourage them to convert.",
  },
  {
    number: "05",
    title: "Google Shopping Ads",
    body: "Showcase products with images, ratings, and pricing in carousel format for eCommerce.",
  },
  {
    number: "06",
    title: "In‑Stream Ads",
    body: "YouTube video ads that capture broad audiences and boost engagement.",
  },
  {
    number: "07",
    title: "Amazon PPC Ads",
    body: "Sponsored product and brand ads to increase visibility and drive sales on Amazon.",
  },
  {
    number: "08",
    title: "Gmail Sponsored Promotions",
    body: "Ads inside Gmail inboxes for direct reach and high‑quality clicks.",
  },
  {
    number: "09",
    title: "Local Service Ads",
    body: "Pay‑per‑lead ads tailored for service‑based industries like HVAC, plumbing, and locksmiths.",
  },
] as const;

function TypesOfEnterprisePpcAdsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[80px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Types Of Enterprise PPC Ads
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Expand Reach With Multi‑Channel Paid Advertising
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3, 6].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {enterprisePpcAdTypes.slice(rowStart, rowStart + 3).map((card) => (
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
      <GradientCtaButton darkSurface>
        Launch Your Enterprise PPC Campaign
      </GradientCtaButton>
    </div>
  );
}

function EnterprisePpcDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <SeoVsPpcEnterpriseBlock />
      <TypesOfEnterprisePpcAdsBlock />
    </section>
  );
}

// ============== C. WellsGroup Enterprise PPC Services ==============

const enterprisePpcServices = [
  {
    title: "Enterprise Keyword Research & Analysis",
    body: "Identify high‑value keywords based on search behavior and industry trends.",
  },
  {
    title: "Landing Page Conversion Optimization",
    body: "A/B testing, persuasive copy, clear CTAs, and seamless UX to increase conversions.",
  },
  {
    title: "Enterprise PPC Ad Management",
    body: "End‑to‑end management including bid optimization, ad copywriting, and budget control.",
  },
  {
    title: "Search Advertising",
    body: "Secure top SERP placements with precise bidding strategies.",
  },
  {
    title: "Google & Bing Ads Management",
    body: "Cross‑platform optimization for higher engagement and conversions.",
  },
  {
    title: "Social Media Advertising",
    body: "Visual campaigns across Meta, LinkedIn, Instagram, and X.",
  },
  {
    title: "Nextdoor Advertising",
    body: "Hyper‑local targeting with relevant, timely messaging.",
  },
  {
    title: "Remarketing Campaigns",
    body: "Re‑engage past visitors with dynamic ad formats.",
  },
  {
    title: "Amazon Marketing",
    body: "Optimize listings, sponsored ads, and boost product sales.",
  },
  {
    title: "YouTube Advertising",
    body: "Story‑driven video ads for brand awareness and engagement.",
  },
  {
    title: "eCommerce Marketing",
    body: "Google Shopping, Amazon Sponsored Products, and Instagram shoppable posts.",
  },
  {
    title: "Ads A/B Split Testing",
    body: "Test ad variations to maximize performance and ROI.",
  },
] as const;

function EnterprisePpcServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Enterprise PPC Services
          </h2>
          <div className="flex flex-col items-center w-full px-[100px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "WellsGroup empowers large enterprises to transform PPC into a scalable growth engine. Through data‑driven strategies and creative execution,"
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "we ensure every campaign delivers qualified leads, maximum ROI, and consistent brand visibility across all markets."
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
              {enterprisePpcServices
                .slice(rowStart, rowStart + 3)
                .map((card) => (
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

// ============== D. Why Choose WellsGroup For Enterprise PPC Services? ==============

const whyChooseEnterprisePpc = [
  {
    number: "01",
    title: "Ongoing Optimization & Reporting",
    body: "Real‑time KPI monitoring with transparent reporting.",
  },
  {
    number: "02",
    title: "Comprehensive PPC Audit",
    body: "In‑depth analysis to uncover growth opportunities.",
  },
  {
    number: "03",
    title: "Certified Google Ads Partner",
    body: "Advanced strategies from a certified team.",
  },
  {
    number: "04",
    title: "Client‑Focused Approach",
    body: "Solutions aligned with your business goals.",
  },
  {
    number: "05",
    title: "Transparent & Ethical Practices",
    body: "Honest campaign management with full visibility.",
  },
  {
    number: "06",
    title: "Multi‑Location PPC",
    body: "Consistent messaging across all branches.",
  },
  {
    number: "07",
    title: "Creative Content",
    body: "Persuasive ad copy that drives clicks and conversions.",
  },
  {
    number: "08",
    title: "Dedicated PPC Specialists",
    body: "A team focused on maximizing ROI.",
  },
  {
    number: "09",
    title: "Data‑Backed Campaigns",
    body: "Decisions driven by analytics for accurate results.",
  },
] as const;

function WhyChooseEnterprisePpcSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For Enterprise PPC Services?
          </h2>
          <div className="flex flex-col items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              {
                "Partnering with WellsGroup means gaining tailored PPC strategies, ongoing optimization, and measurable outcomes."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              {
                "We understand the complexity of large‑scale campaigns and ensure every location, channel, and audience receives the right approach."
              }
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseEnterprisePpc
                .slice(rowStart, rowStart + 3)
                .map((card) => (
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

export function EnterprisePpcBody() {
  return (
    <>
      <EnterprisePpcLightBlockA />
      <EnterprisePpcDarkBlockB />
      <EnterprisePpcServicesSection />
      <WhyChooseEnterprisePpcSection />
    </>
  );
}
