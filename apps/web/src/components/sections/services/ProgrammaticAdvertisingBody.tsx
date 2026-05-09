/**
 * Programmatic Advertising body — Figma node 814:34953.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. What Is Programmatic Advertising? (looping video left + lead
 *         paragraph + "How It Works" sub-heading + 3 gradient-check
 *         bullets + black CTA right)
 *     A2. By analyzing past behavior… (heading-left / 3 gradient-check
 *         bullets + closing line right, no CTA)
 *  B. Dark FULL-BLEED panel — Why Your Business Needs WellsGroup
 *     Programmatic Advertising (centered 2-line H2 via <br> with
 *     orange text-shadow + sub + 6 box-less cards 3×2 stacking title +
 *     description on dark bg + gradient `Book a Consultation` CTA)
 *  C. Light rounded — WellsGroup Programmatic Advertising Services (6
 *     unnumbered dark cards 3×2 + black CTA)
 *  D. Dark rounded — Why Choose For Programmatic Advertising
 *     Services? (centered 2-line H2 via <br> + 6 numbered cards 3×2 +
 *     gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. What Is Programmatic Advertising? ==============

const howItWorksBullets = [
  "Real‑Time Bidding → Ads are placed in milliseconds based on user profiles.",
  "Demand‑Side Platforms → Buy ad space efficiently across multiple channels.",
  "Retargeting → Re‑engage visitors who abandoned carts or bounced from your site.",
] as const;

function WhatIsProgrammaticBlock() {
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
          <source src="/videos/programmatic-what-is.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is Programmatic Advertising?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Stop wasting budget on outdated campaigns. WellsGroup programmatic advertising uses AI‑powered automation and real‑time bidding to buy and optimize ad placements across websites, apps, and social platforms. This ensures your ads reach the right audience at the right time — driving higher revenue and measurable growth."
          }
        </p>
        <div className="flex flex-col gap-[24px] w-full">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-[#333]">
            How It Works
          </h3>
          <ul className="flex flex-col gap-[12px] w-full">
            {howItWorksBullets.map((item) => (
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
        </div>
        <BlackCtaButton>Harness the Power of Automation</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. By analyzing past behavior… ==============

const personalizedBullets = [
  "Cart Abandoners → Encourage checkout with tailored offers.",
  "Content Readers → Serve related ads to deepen engagement.",
  "Pricing Page Visitors → Re‑engage with promotions or incentives.",
] as const;

function PersonalizedAdsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        {
          "By analyzing past behavior, WellsGroup delivers personalized ads at the right moment:"
        }
      </h2>
      <div className="flex flex-col flex-1 gap-[32px]">
        <ul className="flex flex-col gap-[12px] w-full">
          {personalizedBullets.map((item) => (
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
            "Every hurdle becomes an opportunity. With WellsGroup, you keep your brand top‑of‑mind and transform promising visitors into loyal customers."
          }
        </p>
      </div>
    </div>
  );
}

function ProgrammaticLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhatIsProgrammaticBlock />
      <PersonalizedAdsBlock />
    </section>
  );
}

// ============== B. Why Your Business Needs WellsGroup Programmatic Advertising ==============

const whyNeedProgrammaticCards = [
  {
    title: "Precision Targeting",
    body: "Reach audiences by demographics, behaviors, and interests with accuracy.",
  },
  {
    title: "Real‑Time Optimization",
    body: "Adjust bids, creatives, and budgets instantly.",
  },
  {
    title: "Multi‑Channel Reach",
    body: "Engage users across websites, apps, and social media.",
  },
  {
    title: "Efficient Budget Allocation",
    body: "Lower cost per impression, reduce wasted spend.",
  },
  {
    title: "Data‑Driven Insights",
    body: "Smarter decisions with comprehensive analytics.",
  },
  {
    title: "Brand Safety",
    body: "Ensure ads appear on trusted, brand‑aligned platforms.",
  },
] as const;

function WhyNeedProgrammaticSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2
            className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line"
            style={{
              textShadow:
                "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
            }}
          >
            {"Why Your Business Needs\nWellsGroup Programmatic Advertising"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Deliver More Leads With Less Spend
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-start justify-center w-full"
            >
              {whyNeedProgrammaticCards
                .slice(rowStart, rowStart + 3)
                .map((card) => (
                  <div
                    key={card.title}
                    className="flex flex-col flex-1 gap-[12px] items-center"
                  >
                    <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white text-center w-full">
                      {card.title}
                    </h3>
                    <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-full">
                      {card.body}
                    </p>
                  </div>
                ))}
            </li>
          ))}
        </ul>
        <GradientCtaButton darkSurface>Book a Consultation</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. WellsGroup Programmatic Advertising Services ==============

const programmaticServices = [
  {
    title: "Full Media Planning",
    body: "Strategic campaign design for long‑term success.",
  },
  {
    title: "Omnichannel Campaign Management",
    body: "Consistent brand presence across digital touchpoints.",
  },
  {
    title: "Creative & Testing",
    body: "Eye‑catching ads optimized through continuous testing.",
  },
  {
    title: "Video Advertising",
    body: "Immersive video campaigns that capture attention.",
  },
  {
    title: "Audio Advertising",
    body: "Dynamic audio ads across premium publishers.",
  },
  {
    title: "Ongoing Consulting",
    body: "Continuous analysis and optimization for evolving markets.",
  },
] as const;

function ProgrammaticServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Programmatic Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Driven By Data, Focused On Results
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {programmaticServices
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

// ============== D. Why Choose WellsGroup For Programmatic Advertising Services? ==============

const whyChooseProgrammatic = [
  {
    number: "01",
    title: "In‑House Paid Media Analysts",
    body: "Certified specialists with deep expertise.",
  },
  {
    number: "02",
    title: "Smart Targeting & Customization",
    body: "Personalized engagement for best‑fit audiences.",
  },
  {
    number: "03",
    title: "Transparency & Control",
    body: "Clear insights into spend, bids, and performance.",
  },
  {
    number: "04",
    title: "End‑to‑End Campaign Management",
    body: "From planning to reporting, we handle it all.",
  },
  {
    number: "05",
    title: "Agile Marketing Approach",
    body: "Responsive adjustments to market shifts.",
  },
  {
    number: "06",
    title: "Creative Excellence",
    body: "Visually appealing ads designed to convert.",
  },
] as const;

function WhyChooseProgrammaticSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup\nfor Programmatic Advertising Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Partner With Experts Who Deliver Measurable Growth
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseProgrammatic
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

export function ProgrammaticAdvertisingBody() {
  return (
    <>
      <ProgrammaticLightBlockA />
      <WhyNeedProgrammaticSection />
      <ProgrammaticServicesSection />
      <WhyChooseProgrammaticSection />
    </>
  );
}
