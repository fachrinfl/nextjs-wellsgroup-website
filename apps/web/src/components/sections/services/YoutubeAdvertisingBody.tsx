/**
 * YouTube Advertising body — Figma node 811:29925.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Boost Ads Viewership and Conversions (looping video left + 2
 *         paragraphs + black CTA right)
 *     A2. Why Your Business Needs WellsGroup YouTube Marketing
 *         (heading-left / sub + 6 gradient-check bullets right, no CTA)
 *  B. Dark full-bleed panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. A Guide to Advertising on YouTube / What Are YouTube Ads?
 *         (heading-left + 18px sub-line, right column = sub-heading +
 *         2 paragraphs, no CTA)
 *     B2. Types of YouTube Video Advertising (centered heading + 6
 *         numbered cards 3×2 with gap-32 between cards + gradient CTA)
 *  C. Light rounded — WellsGroup YouTube Advertising Services (6
 *     unnumbered cards 3×2 with white titles + black CTA)
 *  D. Dark rounded — Why Choose For YouTube Advertising Services? (2-
 *     line H2 via <br> + 6 numbered cards 3×2 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Boost Ads Viewership and Conversions ==============

function BoostAdsBlock() {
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
          <source src="/videos/youtube-boost.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Boost Ads Viewership and Conversions
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "YouTube is the world’s second‑largest search engine, with billions of hours of content consumed daily. WellsGroup helps you tap into this massive audience with highly targeted video ads, expertly managed campaigns, and data‑driven strategies."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Viewers are twice as likely to purchase after seeing a YouTube ad, and over 70% say the platform increases brand awareness. With WellsGroup, your ads reach the right audience at the right time — converting views into measurable growth."
            }
          </p>
        </div>
        <BlackCtaButton>Launch My YouTube Campaign</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Why Your Business Needs WellsGroup YouTube Marketing ==============

const youtubeMarketingBullets = [
  "Cost‑Efficient → Lower cost‑per‑view than search ads.",
  "Laser‑Focused Targeting → Precision segmentation for higher conversions.",
  "In‑Depth Reporting → Real‑time insights into performance.",
  "High Flexibility → Multiple formats to fit campaign goals.",
  "Amazing Reach → Access to 2+ billion logged‑in users.",
  "Google Integration → Unified campaigns across YouTube, Search, Gmail, and Display.",
] as const;

function WhyNeedYoutubeMarketingBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        Why Your Business Needs WellsGroup YouTube Marketing
      </h2>
      <div className="flex flex-col flex-1 gap-[32px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Boost ROI with strategies built for growth:
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {youtubeMarketingBullets.map((item) => (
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
    </div>
  );
}

function YoutubeLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <BoostAdsBlock />
      <WhyNeedYoutubeMarketingBlock />
    </section>
  );
}

// ============== B1. A Guide to Advertising on YouTube / What Are YouTube Ads? ==============

function WhatAreYoutubeAdsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          A Guide to Advertising on YouTube
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8]">
          Reach Audiences Where They Watch, Learn, and Decide
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px]">
        <h3 className="font-sans font-semibold leading-[1.6] text-[18px] text-[#a0a7b8]">
          What Are YouTube Ads?
        </h3>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "YouTube ads are promotional videos that run before, during, or after content on the platform. Managed through Google Ads, they leverage the same powerful targeting options — combining search history and viewing habits to place your brand in front of the right audience."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "With formats ranging from pay‑per‑view (PPV) to pay‑per‑click (PPC), WellsGroup ensures your campaigns are optimized for both awareness and conversions."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Types of YouTube Video Advertising ==============

const youtubeAdTypes = [
  {
    number: "01",
    title: "Skippable In‑Stream Ads",
    body: "Appear before, during, or after videos and can be skipped after 5 seconds. Best for storytelling and brand awareness.",
  },
  {
    number: "02",
    title: "Non‑Skippable In‑Stream Ads",
    body: "Short ads (30 seconds or less) that must be watched. Ideal for guaranteed exposure and awareness campaigns.",
  },
  {
    number: "03",
    title: "In‑Feed Video Ads",
    body: "Show up in search results, related videos, or the YouTube homepage. Perfect for driving consideration and conversions.",
  },
  {
    number: "04",
    title: "Bumper Ads",
    body: "Six‑second, non‑skippable ads. Great for quick messages, flash sales, or retargeting.",
  },
  {
    number: "05",
    title: "Overlay Ads",
    body: "Semi‑transparent ads at the bottom of videos. Effective for promoting offers or CTAs alongside content.",
  },
  {
    number: "06",
    title: "Masthead Ads",
    body: "Premium homepage placements with autoplay video. Best for product launches, events, or campaigns needing massive reach.",
  },
] as const;

function YoutubeAdTypesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
        Types of YouTube Video Advertising
      </h2>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {youtubeAdTypes.slice(rowStart, rowStart + 3).map((card) => (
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
      <GradientCtaButton darkSurface>Book a Consultation</GradientCtaButton>
    </div>
  );
}

function YoutubeDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <WhatAreYoutubeAdsBlock />
      <YoutubeAdTypesBlock />
    </section>
  );
}

// ============== C. WellsGroup YouTube Advertising Services ==============

const youtubeServices = [
  {
    title: "Campaign Development",
    body: "Tailored strategies built on audience research.",
  },
  {
    title: "Keyword Research",
    body: "Identify high‑performing search terms.",
  },
  {
    title: "Ad Copywriting",
    body: "Persuasive scripts and CTAs that drive clicks.",
  },
  {
    title: "A/B Testing",
    body: "Optimize formats and targeting.",
  },
  {
    title: "Channel Management",
    body: "End‑to‑end YouTube presence management.",
  },
  {
    title: "Bid Management",
    body: "Real‑time adjustments for cost‑efficient placements.",
  },
] as const;

function YoutubeServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup YouTube Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Delivering campaigns that convert:
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {youtubeServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup For YouTube Advertising Services? ==============

const whyChooseYoutube = [
  {
    number: "01",
    title: "Certified Google Partner Expertise",
    body: "Campaigns managed by certified Google Ads specialists.",
  },
  {
    number: "02",
    title: "Cross‑Channel Campaign Execution",
    body: "Seamless integration across YouTube, Search, Gmail, and Display.",
  },
  {
    number: "03",
    title: "Goal‑Oriented Reporting",
    body: "Transparent insights into impressions, clicks, and conversions.",
  },
  {
    number: "04",
    title: "Focused Audience Targeting",
    body: "Precision targeting to reach the right viewers at the right time.",
  },
  {
    number: "05",
    title: "Flexible Budget Options",
    body: "Scalable solutions for startups and enterprises alike.",
  },
  {
    number: "06",
    title: "Sustainable ROI Growth",
    body: "Long‑term strategies designed to maximize returns.",
  },
] as const;

function WhyChooseYoutubeSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup\nfor YouTube Advertising Services?"}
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
              {whyChooseYoutube.slice(rowStart, rowStart + 3).map((card) => (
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

export function YoutubeAdvertisingBody() {
  return (
    <>
      <YoutubeLightBlockA />
      <YoutubeDarkBlockB />
      <YoutubeServicesSection />
      <WhyChooseYoutubeSection />
    </>
  );
}
