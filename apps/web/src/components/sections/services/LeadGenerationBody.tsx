/**
 * Lead Generation Services body — Figma node 814:37561.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Grow Your Revenue With Expert Lead Generation Solutions
 *         (looping video left + 2 paragraphs right, no CTA)
 *     A2. What Is Lead Generation? (heading-left + 18px sub-line / 2
 *         paragraphs + black CTA right)
 *  B. Dark FULL-BLEED panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. Lead Nurturing Services (heading-left with orange text-shadow
 *         + 2 sub-lines / 5 gradient-check bullets right, no CTA)
 *     B2. WellsGroup Proprietary Tools (centered H2 with orange shadow
 *         + 3-line intro + 4 unboxed text columns Score / Stats /
 *         WellsAI / Local + gradient `Book a Consultation`)
 *  C. Light rounded — WellsGroup Lead Generation Services (9
 *     unnumbered dark cards 3×3 + black CTA)
 *  D. Dark rounded — Why Choose For Lead Generation Services? (2-line
 *     H2 via <br> + 4-line sub + 6 numbered cards 3×2 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

const ORANGE_SHADOW =
  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)";

// ============== A1. Grow Your Revenue With Expert Lead Generation Solutions ==============

function GrowRevenueBlock() {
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
          <source src="/videos/lead-gen-grow-revenue.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Grow Your Revenue With Expert Lead Generation Solutions
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Stop wasting valuable time on strategies that fail to deliver measurable results. WellsGroup empowers businesses of all sizes to attract qualified, high‑intent leads and nurture them into paying customers. By leveraging a multi‑channel, data‑driven approach, our team ensures that every campaign is designed to reach the right audience, improve lead quality, and accelerate the sales cycle."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With WellsGroup, you don’t just fill your pipeline — you build a predictable stream of prospects ready to convert. Through SEO, PPC, social media, email marketing, and advanced automation tools, we create strategies that maximize ROI and keep your brand top‑of‑mind. Our focus is on delivering sustainable growth by turning interest into action and action into sales."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. What Is Lead Generation? ==============

function WhatIsLeadGenBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is Lead Generation?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#333]">
          Improve Customer Engagement And Grow Your Client Base
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px]">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Lead generation is the process of attracting high‑quality prospects who have shown genuine interest in your products or services, and nurturing them until they become paying customers. For many businesses, generating leads is a top priority — yet studies show that a majority of B2B companies still struggle to acquire leads that truly convert."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup helps you overcome this challenge by identifying the best lead generation channels for your business and tailoring strategies to match your audience’s needs. By combining Inbound Lead Generation (SEO, content marketing, social media, webinars, email) with Outbound Lead Generation (PPC, display ads, direct outreach), we ensure your pipeline is consistently filled with prospects who are ready to engage and convert."
            }
          </p>
        </div>
        <BlackCtaButton>Start Generating Leads</BlackCtaButton>
      </div>
    </div>
  );
}

function LeadGenLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <GrowRevenueBlock />
      <WhatIsLeadGenBlock />
    </section>
  );
}

// ============== B1. Lead Nurturing Services ==============

const leadNurturingBullets = [
  "Quality content aligned to buyer personas",
  "Multi‑channel outreach",
  "Personalized messaging",
  "Automated follow‑ups",
  "Targeted CTAs and continuous optimization",
] as const;

function LeadNurturingBlock() {
  return (
    <div className="flex gap-[48px] items-start max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col flex-1 gap-[24px]">
        <h2
          className="font-display font-extrabold leading-[1.2] text-[36px] text-white"
          style={{ textShadow: ORANGE_SHADOW }}
        >
          Lead Nurturing Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          Stay Top‑Of‑Mind During Key Moments
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          WellsGroup keeps prospects engaged with:
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <ul className="flex flex-col gap-[12px] w-full">
          {leadNurturingBullets.map((item) => (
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
    </div>
  );
}

// ============== B2. WellsGroup Proprietary Tools ==============

const proprietaryTools = [
  {
    title: "WellsGroup Score",
    body: "Evaluates digital health to guide campaigns.",
  },
  {
    title: "WellsGroup Stats",
    body: "Real‑time tracking across inbound and outbound channels.",
  },
  {
    title: "WellsAI",
    body: "Enhances visibility across AI search platforms.",
  },
  {
    title: "WellsGroup Local",
    body: "Reputation management and local market automation.",
  },
] as const;

function ProprietaryToolsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2
          className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center"
          style={{ textShadow: ORANGE_SHADOW }}
        >
          WellsGroup Proprietary Tools
        </h2>
        <div className="flex flex-col items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Reach your target audience with targeted lead generation strategies.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            At WellsGroup, we invest in custom-built technologies to build
            campaigns
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            that support long sales cycles and help you stay top-of-mind during
            key moments.
          </p>
        </div>
      </div>
      <ul className="flex gap-[48px] items-start justify-center w-full">
        {proprietaryTools.map((card) => (
          <li
            key={card.title}
            className="flex flex-col flex-1 gap-[16px] items-center"
          >
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white text-center w-full">
              {card.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-full">
              {card.body}
            </p>
          </li>
        ))}
      </ul>
      <GradientCtaButton darkSurface>Book a Consultation</GradientCtaButton>
    </div>
  );
}

function LeadGenDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <LeadNurturingBlock />
      <ProprietaryToolsBlock />
    </section>
  );
}

// ============== C. WellsGroup Lead Generation Services ==============

const leadGenServices = [
  {
    title: "Content Marketing",
    body: "Fresh, relevant content designed to attract and engage prospects.",
  },
  {
    title: "Email Marketing",
    body: "Targeted campaigns powered by automation for consistent engagement.",
  },
  {
    title: "Search Engine Optimization",
    body: "Capture organic traffic with optimized visibility and keyword targeting.",
  },
  {
    title: "Social Media Marketing",
    body: "Build connections and drive leads on Facebook, LinkedIn, and X.",
  },
  {
    title: "PPC Advertising",
    body: "Instant exposure to high‑intent customers with cost‑efficient campaigns.",
  },
  {
    title: "Web Design & Development",
    body: "Conversion‑focused, mobile‑friendly websites that turn visitors into customers.",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    body: "A/B testing, heatmaps, and analytics to boost conversions.",
  },
  {
    title: "Online Reputation Management",
    body: "Monitor, manage, and enhance brand credibility across platforms.",
  },
  {
    title: "Video Production",
    body: "Engaging video ads, demos, and storytelling to capture attention.",
  },
] as const;

function LeadGenServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Lead Generation Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Comprehensive Solutions To Capture And Convert High‑Intent Prospects
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {leadGenServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup For Lead Generation Services? ==============

const whyChooseLeadGen = [
  {
    number: "01",
    title: "Lead Tracking & Reporting",
    body: "Data‑driven insights that guide smarter campaigns.",
  },
  {
    number: "02",
    title: "No Long‑Term Commitment",
    body: "Scale efforts without added risk or pressure.",
  },
  {
    number: "03",
    title: "Affordable Solutions",
    body: "Flexible plans tailored to your budget and growth goals.",
  },
  {
    number: "04",
    title: "Personalized Lead Nurturing",
    body: "Campaigns aligned with prospect behavior for higher conversions.",
  },
  {
    number: "05",
    title: "Transparency & Collaboration",
    body: "Full visibility and aligned strategies at every stage.",
  },
  {
    number: "06",
    title: "Human‑Driven AI",
    body: "AI efficiency guided by expert oversight for accuracy and impact.",
  },
] as const;

function WhyChooseLeadGenSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup\nFor Lead Generation Services?"}
          </h2>
          <div className="flex flex-col items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Build Credibility Before a Sales Conversation Begins
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Recognized for top lead generation services, WellsGroup has
              acquired numerous awards for its exceptional work.
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              We follow a results-driven approach to help businesses achieve
              their goals.
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Here’s why WellsGroup is one of the best lead generation services
              providers:
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseLeadGen.slice(rowStart, rowStart + 3).map((card) => (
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

export function LeadGenerationBody() {
  return (
    <>
      <LeadGenLightBlockA />
      <LeadGenDarkBlockB />
      <LeadGenServicesSection />
      <WhyChooseLeadGenSection />
    </>
  );
}
