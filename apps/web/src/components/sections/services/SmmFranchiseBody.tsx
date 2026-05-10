/* eslint-disable @next/next/no-img-element */
/**
 * Franchise Social Media Marketing body — Figma node 835:51948.
 *
 * Layout uses 4 outer panels packing 6 sub-sections:
 *  A. Light rounded panel (gap-100):
 *     A1. Results‑Driven Franchise Social Media Marketing Solutions
 *         (video left + 4-paragraph body + black CTA right)
 *     A2. What Is Franchise Social Media Marketing?
 *         (heading-only-left + sub-headline + 2-paragraph body, NO CTA)
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. Franchise Social Media Marketing vs. Management
 *         (centered H2 + sub-headline + intro + 2 comparison cards
 *         side-by-side + closing 2-line paragraph, NO CTA)
 *     B2. Create A Winning Franchise Social Media Strategy
 *         (heading-left + sub-headline + 1-paragraph body+CTA-right
 *         + gradient CTA "Boost My Brand Recognition")
 *  C. Light rounded panel:
 *     C1. WellsGroup Franchise Social Media Services
 *         (centered H2 + 2-line intro + 9 unnumbered cards 3×3 +
 *         black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Franchise Social
 *     Media Management Services? (6 numbered cards 3×2 + gradient
 *     CTA "Partner With WellsGroup"). Figma copy bug preserved:
 *     H2 says "Management" while page is about "Marketing".
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Results‑Driven Franchise SMM Solutions ==============

function ResultsDrivenSolutionsBlock() {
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
          <source src="/videos/franchise-smm-results.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start">
        <div className="flex flex-col gap-[24px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            {"Results‑Driven Franchise Social Media Marketing Solutions"}
          </h2>
          <div className="flex flex-col gap-[16px] w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Inconsistent branding can jeopardize the credibility of your multi‑location business and weaken customer trust. WellsGroup’s franchise social media marketing services deliver a cohesive strategy that ensures brand consistency and recognition at both corporate and local levels."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Through our results‑driven solutions, we help franchises connect with audiences on a personal level, foster meaningful interactions, and accelerate business growth. By leveraging franchise social media opportunities, WellsGroup expands your reach like never before."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "From content creation and ad campaign management to campaign monitoring and ongoing optimization, our experts are dedicated to delivering profitable results for every franchise location."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Partner with WellsGroup to not only enhance brand recognition but also strengthen consumer trust and loyalty across all markets."
              }
            </p>
          </div>
        </div>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. What Is Franchise Social Media Marketing? ==============

function WhatIsFranchiseSmmBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is Franchise Social Media Marketing?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          Boost Brand Recall With A Unified Strategy
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Consistent branding across platforms can increase brand recognition by up to 89%. In contrast, inconsistency dilutes identity and makes it harder for customers to remember your brand."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "WellsGroup develops standardized brand guidelines, content workflows, and communication strategies to ensure every franchise location represents your brand authentically. Our cohesive approach maximizes engagement across corporate and branch levels, building a strong, recognizable identity that drives growth."
          }
        </p>
      </div>
    </div>
  );
}

function FranchiseSmmLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <ResultsDrivenSolutionsBlock />
      <WhatIsFranchiseSmmBlock />
    </section>
  );
}

// ============== B1. Franchise SMM vs. Management ==============

const comparisonCards = [
  {
    title: "Franchise Social Media Marketing ",
    body: "Content creation, brand promotion, awareness building, and reputation development.",
  },
  {
    title: "Franchise Social Media Management ",
    body: "Platform updates, comment and message handling, custom graphics and videos, and strategic content calendars.",
  },
] as const;

function MarketingVsManagementBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[32px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Franchise Social Media Marketing vs. Management
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center">
            {"Which Strategy Works Best For Multi‑Location Companies?"}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Both marketing and management are essential — and together, they create a well‑rounded online presence."
            }
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {comparisonCards.map((card) => (
          <article
            key={card.title}
            className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px] self-stretch"
          >
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
              {card.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {card.body}
            </p>
          </article>
        ))}
      </div>
      <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center px-[120px] whitespace-pre-wrap">
        {
          "WellsGroup combines both approaches to showcase your brand, engage customers, \nand maintain consistency across all locations."
        }
      </p>
    </div>
  );
}

// ============== B2. Create A Winning Franchise Strategy ==============

function CreateWinningStrategyBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          Create A Winning Franchise Social Media Strategy
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          {"Company‑Wide Guidelines With Local Impact"}
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Launching without a central strategy risks miscommunication and brand inconsistency. WellsGroup develops enterprise‑level guidelines and location‑specific content plans, supported by advanced management software to publish content, monitor engagement, and track results in real time."
          }
        </p>
        <GradientCtaButton darkSurface>Boost My Brand Recognition</GradientCtaButton>
      </div>
    </div>
  );
}

function FranchiseSmmDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <MarketingVsManagementBlock />
      <CreateWinningStrategyBlock />
    </section>
  );
}

// ============== C. Franchise SMM Services — 9 cards 3×3 ==============

const franchiseServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Search Engine Optimization ",
    body: "Increase visibility and attract qualified traffic with targeted SEO strategies.",
  },
  {
    title: "Web Design & Development ",
    body: "Create seamless, user‑friendly websites that reflect your brand identity and convert visitors.",
  },
  {
    title: "Video Production",
    body: "Deliver engaging video content that tells your story and boosts conversions.",
  },
  {
    title: "Email Marketing",
    body: "Nurture leads with personalized campaigns, automation, and compelling CTAs.",
  },
  {
    title: "Content Writing ",
    body: "Position your brand as an industry leader with high‑value, audience‑focused content.",
  },
  {
    title: "Online Reputation Management",
    body: "Safeguard your brand image with proactive monitoring and review management.",
  },
  {
    title: "Conversion Rate Optimization",
    body: "Optimize customer journeys with A/B testing and data‑driven improvements.",
  },
  {
    title: "Link Building ",
    body: "Strengthen domain authority and rankings with quality backlinks.",
  },
  {
    title: "ADA Compliance Services",
    body: "Ensure accessibility and compliance across all digital assets.",
  },
];

function FranchiseServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Franchise Social Media Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "WellsGroup provides a complete suite of franchise social media services designed to strengthen brand identity, \nexpand reach, and drive measurable growth across every location."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {franchiseServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseFranchise = [
  {
    number: "01",
    title: "Consumer Research",
    body: "Understand audience needs, behaviors, and pain points for targeted campaigns.",
  },
  {
    number: "02",
    title: "A/B Testing ",
    body: "Optimize strategies with data‑driven comparisons and measurable improvements.",
  },
  {
    number: "03",
    title: "Social Media Monitoring ",
    body: "Track mentions, reviews, and engagement to maintain a positive brand image.",
  },
  {
    number: "04",
    title: "Omnichannel Marketing",
    body: "Deliver consistent messaging across social, email, and web platforms.",
  },
  {
    number: "05",
    title: "In‑Depth Data Analysis",
    body: "Gain actionable insights to refine campaigns and maximize ROI.",
  },
  {
    number: "06",
    title: "Dedicated Project Management",
    body: "Expert oversight with transparent reporting and timely execution.",
  },
] as const;

function WhyChooseFranchiseSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Franchise Social Media Management Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Partnering with WellsGroup means gaining access to a team that combines data‑driven insights, advanced tools, \nand hands‑on expertise to deliver consistent results across all franchise locations."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseFranchise.slice(rowStart, rowStart + 3).map((card) => (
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

export function SmmFranchiseBody() {
  return (
    <>
      <FranchiseSmmLightBlockA />
      <FranchiseSmmDarkBlockB />
      <FranchiseServicesSection />
      <WhyChooseFranchiseSection />
    </>
  );
}
