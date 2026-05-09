/**
 * Enterprise SEO body — Figma node 720:32364.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` with `gap-[100px]` between
 *     two stacked sub-blocks:
 *      A1. Are Your Enterprise SEO Efforts Driving Favorable Results?
 *          — looping video left, intro + 6 single-line bullets +
 *          closing + black CTA right.
 *      A2. What Is Enterprise SEO? — two-col (heading + sub left, lead
 *          line + paragraph + black CTA right).
 *  B. Dark `bg-[#0f0f0f] py-[100px]` (NO rounded corners) with
 *     `gap-[100px]` between two stacked sub-blocks:
 *      B1. Why Your Business Needs Enterprise SEO Solutions — 6
 *          numbered cards (3×2) + gradient CTA.
 *      B2. An Enterprise SEO Agency That Delivers Real Results —
 *          left-heading / right-content split with 3 single-line
 *          bullets (tertiary text on dark) + gradient CTA.
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup Enterprise SEO
 *     Services: 9 unnumbered cards (3×3, centered heading) + black CTA.
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` Why Choose 6 numbered
 *     cards (3×2, centered heading) + gradient CTA.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Are Your Enterprise SEO Efforts Driving Favorable Results? ==============

const enterpriseChallenges = [
  "Reduced Online Visibility",
  "Poor Website Performance",
  "Lost Organic Traffic and Leads",
  "Missed Revenue Opportunities",
  "Negative Brand Image",
  "Higher Cost Per Acquisition",
] as const;

function EnterpriseEffortsBlock() {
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
          <source src="/videos/enterprise-seo-efforts.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Are Your Enterprise SEO Efforts Driving Favorable Results?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "For global brands, even small inefficiencies in enterprise SEO can result in millions of dollars in lost revenue. Common challenges include:"
          }
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {enterpriseChallenges.map((item) => (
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
            "WellsGroup delivers enterprise-scale SEO solutions that boost rankings, enhance user experience, and drive measurable conversions."
          }
        </p>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. What Is Enterprise SEO? ==============

function WhatIsEnterpriseSeoBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is Enterprise SEO?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Globally, billions of people search online every day. Enterprise SEO ensures your business remains visible across search engines and AI-powered results."
          }
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[24px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Build a Sustainable Marketing Engine
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Enterprise SEO is the strategic execution of large-scale optimization tactics to rank thousands of unique pages across multiple services, product lines, and geographies. Unlike small business SEO, enterprise SEO targets vast audiences and millions of keywords."
            }
          </p>
        </div>
        <BlackCtaButton>Book a Consultation</BlackCtaButton>
      </div>
    </div>
  );
}

function EnterpriseEffortsAndWhatIsSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <EnterpriseEffortsBlock />
      <WhatIsEnterpriseSeoBlock />
    </section>
  );
}

// ============== B1. Why Your Business Needs Enterprise SEO Solutions ==============

const whyNeedCards = [
  {
    number: "01",
    title: "Business Intelligence",
    body: "Actionable insights from user behavior and market gaps.",
  },
  {
    number: "02",
    title: "Improved User Experience",
    body: "Seamless, frictionless journeys across digital properties.",
  },
  {
    number: "03",
    title: "Greater Brand Visibility",
    body: "Higher rankings and stronger audience reach.",
  },
  {
    number: "04",
    title: "Higher Conversion Rates",
    body: "ROI-driven strategies aligned with user intent.",
  },
  {
    number: "05",
    title: "Competitive Edge",
    body: "Optimization across content, technical SEO, and local search.",
  },
  {
    number: "06",
    title: "Cost-Effective Marketing",
    body: "Long-term strategies that maximize returns.",
  },
] as const;

function WhyNeedEnterpriseSeoBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white w-full">
          Why Your Business Needs Enterprise SEO Solutions
        </h2>
        <div className="flex flex-col gap-[12px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Stand Out in a Competitive Market
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "With thousands of large businesses competing for attention, WellsGroup helps you dominate your market with enterprise SEO strategies that deliver:"
            }
          </p>
        </div>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {whyNeedCards.slice(rowStart, rowStart + 3).map((card) => (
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
      <GradientCtaButton darkSurface>Dominate Search Results</GradientCtaButton>
    </div>
  );
}

// ============== B2. An Enterprise SEO Agency That Delivers Real Results ==============

const realResultsBullets = [
  "Organic Traffic Growth",
  "Top Keyword Rankings",
  "Conversion Rate Improvements",
] as const;

function RealResultsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white flex-1 max-w-[672px]">
        An Enterprise SEO Agency That Delivers Real Results
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[24px] w-full">
          <div className="flex flex-col gap-[12px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              Custom Solutions for Maximum Business Impact.
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {
                "WellsGroup specializes in driving organic growth and maximizing visibility for enterprise-level businesses. Our proven strategies have helped multi-location companies achieve:"
              }
            </p>
          </div>
          <ul className="flex flex-col gap-[12px] w-full">
            {realResultsBullets.map((item) => (
              <li key={item} className="flex gap-[16px] items-start w-full">
                <div className="block shrink-0 pt-[3px]">
                  <GradientCheckIcon />
                </div>
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <GradientCtaButton darkSurface>
          Create a Better Brand Experience
        </GradientCtaButton>
      </div>
    </div>
  );
}

function WhyNeedAndRealResultsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center px-[80px] py-[100px] w-full">
      <WhyNeedEnterpriseSeoBlock />
      <RealResultsBlock />
    </section>
  );
}

// ============== C. WellsGroup Enterprise SEO Services (9 cards 3×3) ==============

const enterpriseServices = [
  {
    title: "Enterprise SEO Audits",
    body: "Comprehensive audits and competitor analysis.",
  },
  {
    title: "Enterprise Local SEO",
    body: "Geo-targeted content and citation management.",
  },
  {
    title: "Content Writing",
    body: "Conversion-focused strategies aligned with brand voice.",
  },
  {
    title: "Link Building",
    body: "Ethical, high-quality backlinks to boost authority.",
  },
  {
    title: "Search Engine Marketing",
    body: "Paid advertising and keyword strategies at scale.",
  },
  {
    title: "Conversion Rate Optimization",
    body: "Data-driven improvements to maximize actions.",
  },
  {
    title: "eCommerce SEO",
    body: "Optimized product pages and site architecture.",
  },
  {
    title: "Technical Optimization",
    body: "Crawlability, indexing, and site performance fixes.",
  },
  {
    title: "Google Analytics",
    body: "Actionable insights to refine strategies and improve ROI.",
  },
] as const;

function EnterpriseServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Enterprise SEO Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Scalable Solutions Tailored to Your Needs
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {enterpriseServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup for Enterprise SEO Management? ==============

const whyChooseEnterprise = [
  {
    number: "01",
    title: "Multi-Platform Mastery",
    body: "SEO, social media, and content integration.",
  },
  {
    number: "02",
    title: "Comprehensive Reporting",
    body: "Actionable insights beyond raw numbers.",
  },
  {
    number: "03",
    title: "Data-Driven Results",
    body: "Strategies refined through analytics, not guesswork.",
  },
  {
    number: "04",
    title: "Scalable Solutions",
    body: "Future-proof strategies that grow with your business.",
  },
  {
    number: "05",
    title: "Proven Growth Formula",
    body: "Sustainable, measurable growth across industries.",
  },
  {
    number: "06",
    title: "Industry-Agnostic Approach",
    body: "Innovative solutions tailored to diverse sectors.",
  },
] as const;

function WhyChooseEnterpriseSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup for Enterprise SEO Management?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Unlock Your Full Organic Growth Potential
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseEnterprise.slice(rowStart, rowStart + 3).map((card) => (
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

export function EnterpriseSeoBody() {
  return (
    <>
      <EnterpriseEffortsAndWhatIsSection />
      <WhyNeedAndRealResultsSection />
      <EnterpriseServicesSection />
      <WhyChooseEnterpriseSeoSection />
    </>
  );
}
