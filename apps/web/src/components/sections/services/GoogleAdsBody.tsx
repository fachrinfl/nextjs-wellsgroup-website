/**
 * Google Ads Management body — Figma node 802:20906.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Get Maximum Returns on Your Advertising Investment
 *         (looping video left + 2 paragraphs + black CTA right)
 *     A2. What You Need To Know About Google Ads Manager
 *         (heading-left / 2-paragraph + 4 gradient-check bullets right)
 *     A3. Advertising With Google Ad Manager
 *         (centered heading w/ <br> + 2 paragraphs + 2-col 2×2 bullet
 *         grid + black CTA)
 *  B. Dark full-bleed panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. Why Your Business Needs Google Ads Management
 *         (heading-left w/ <br> / sub + 6 gradient-check bullets right)
 *     B2. Implementation Process (centered heading + sub + 6 numbered
 *         cards 3×2, gap-32 between cards + gradient CTA)
 *  C. Light rounded — WellsGroup Google Ads Services (9 unnumbered
 *     cards 3×3, grey-on-grey titles per Figma + black CTA)
 *  D. Dark rounded — Why Choose For Google Ads Management Services?
 *     (centered heading w/ <br> + sub + 6 numbered cards 3×2 + gradient
 *     CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Get Maximum Returns on Your Advertising Investment ==============

function GetMaximumReturnsBlock() {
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
          <source src="/videos/google-ads-investment.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Get Maximum Returns on Your Advertising Investment
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Google Ads is one of the most powerful lead generation tools, delivering up to $8 in profit for every $1 spent. However, without the right strategy, it can quickly become a money drain."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup ensures your campaigns are set up, monitored, and optimized to maximize ROI, lower acquisition costs, and increase conversions. Our certified Google Ads specialists help you reach the right audience, drive qualified leads, and fully leverage the platform’s potential."
            }
          </p>
        </div>
        <BlackCtaButton>Boost My Ad Revenue</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. What You Need To Know About Google Ads Manager ==============

const adsManagerBullets = [
  "Search Network → Ads on Google search results.",
  "Display Network → Ads across Google partner sites.",
  "Video Ads → YouTube pre‑roll and mid‑roll ads.",
  "Shopping Ads → Product listings in search results.",
] as const;

function WhatYouNeedToKnowBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        What You Need To Know About Google Ads Manager
      </h2>
      <div className="flex flex-col flex-1 gap-[32px]">
        <div className="flex flex-col gap-[16px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Google Ads allows businesses to display ads across search results, YouTube, and partner websites."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            WellsGroup helps you navigate:
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {adsManagerBullets.map((item) => (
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

// ============== A3. Advertising With Google Ad Manager ==============

const advertisingBullets = [
  "Centralize ad inventory across web, mobile, video, and apps.",
  "Compete effectively using third‑party networks.",
  "Access detailed reporting for in‑depth insights.",
  "Shopping Ads → Product listings in search results.",
] as const;

function AdvertisingWithGoogleAdManagerBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-[650px] whitespace-pre-line">
          {"Advertising With\nGoogle Ad Manager"}
        </h2>
        <div className="flex flex-col gap-[16px] items-center">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {
              "For large publishers, WellsGroup provides granular controls and advanced monetization through Google Ad Manager."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            We help you:
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-[48px] gap-y-[12px] w-full justify-center">
        {advertisingBullets.map((item) => (
          <div key={item} className="flex gap-[16px] items-start">
            <div className="block shrink-0 pt-[3px]">
              <GradientCheckIcon />
            </div>
            <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
              {item}
            </p>
          </div>
        ))}
      </div>
      <BlackCtaButton>Set Up My Google Ad Manager</BlackCtaButton>
    </div>
  );
}

function GoogleAdsLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <GetMaximumReturnsBlock />
      <WhatYouNeedToKnowBlock />
      <AdvertisingWithGoogleAdManagerBlock />
    </section>
  );
}

// ============== B1. Why Your Business Needs Google Ads Management ==============

const whyNeedBullets = [
  "Granular Targeting → Demographic, geographic, and interest‑based precision.",
  "Detailed Reporting → CTR, CPC, CPA, and ROI insights",
  "Testing Environment → Safe experimentation with creatives and landing pages.",
  "Budget Management → Allocate resources to high‑performing campaigns.",
  "Ad Placement Expertise → Optimize formats and locations for engagement.",
  "Policy Compliance → Ensure ads meet Google’s strict standards.",
] as const;

function WhyYourBusinessNeedsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full px-[80px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white flex-1 max-w-[672px] whitespace-pre-line">
        {"Why Your Business Needs\nGoogle Ads Management"}
      </h2>
      <div className="flex flex-col flex-1 gap-[24px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Mismanaged ads waste budget and frustrate audiences. WellsGroup prevents this by delivering:"
          }
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {whyNeedBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center w-full">
              <div className="block shrink-0">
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

// ============== B2. Implementation Process ==============

const implementationSteps = [
  {
    number: "01",
    title: "Paid Search Analysis",
    body: "Identify opportunities and optimize existing campaigns.",
  },
  {
    number: "02",
    title: "Campaign Setup",
    body: "Build tailored campaigns aligned with your business goals.",
  },
  {
    number: "03",
    title: "Ad Variation Testing",
    body: "Test multiple ad versions to maximize performance.",
  },
  {
    number: "04",
    title: "Conversion Tracking",
    body: "Monitor leads and sales with precision.",
  },
  {
    number: "05",
    title: "ROI Analysis",
    body: "Refine targeting and budgets for maximum returns.",
  },
  {
    number: "06",
    title: "Maintenance & Reporting",
    body: "Continuous optimization with transparent reporting.",
  },
] as const;

function ImplementationProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Implementation Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          WellsGroup Follows a Proven Growth Formula
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {implementationSteps.slice(rowStart, rowStart + 3).map((card) => (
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
      <GradientCtaButton darkSurface>Set Up My Google Ads Manager</GradientCtaButton>
    </div>
  );
}

function GoogleAdsDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <WhyYourBusinessNeedsBlock />
      <ImplementationProcessBlock />
    </section>
  );
}

// ============== C. WellsGroup Google Ads Services ==============

const googleAdsServices = [
  {
    title: "Keyword Research",
    body: "Identify ROI‑driven keywords.",
  },
  {
    title: "Ad Copy Creation",
    body: "Persuasive text that drives clicks.",
  },
  {
    title: "A/B Testing",
    body: "Optimize headlines, CTAs, and ad groups.",
  },
  {
    title: "Campaign Setup",
    body: "Smooth launch or transition from previous agency.",
  },
  {
    title: "Competitor Analysis",
    body: "Benchmark against rivals for improvement.",
  },
  {
    title: "Landing Page Design",
    body: "Conversion‑focused layouts.",
  },
  {
    title: "Analytics & Reporting",
    body: "Track impressions, clicks, and conversions.",
  },
  {
    title: "Ad Retargeting",
    body: "Re‑engage visitors who didn’t convert.",
  },
  {
    title: "Bid Management",
    body: "Optimize bids for cost‑efficient ad positions.",
  },
] as const;

function GoogleAdsServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Google Ads Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Fully integrated solutions to improve your Ad Quality Score:
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {googleAdsServices.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
                >
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-[#a0a7b8]">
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

// ============== D. Why Choose WellsGroup For Google Ads Management Services? ==============

const whyChooseGoogleAds = [
  {
    number: "01",
    title: "Certified Google Partner Expertise",
    body: "Campaigns managed by certified specialists.",
  },
  {
    number: "02",
    title: "Transparent Reporting",
    body: "Full visibility into performance and spend.",
  },
  {
    number: "03",
    title: "Expert Consultations",
    body: "Strategic guidance beyond PPC management.",
  },
  {
    number: "04",
    title: "Analytics Integration",
    body: "Data‑driven decisions powered by Google Analytics.",
  },
  {
    number: "05",
    title: "Industry‑Specific Strategies",
    body: "Tailored solutions for your sector.",
  },
  {
    number: "06",
    title: "Flexible Engagement Models",
    body: "Month‑to‑month contracts with no long‑term lock‑ins.",
  },
] as const;

function WhyChooseGoogleAdsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup\nfor Google Ads Management Services?"}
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
              {whyChooseGoogleAds.slice(rowStart, rowStart + 3).map((card) => (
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

export function GoogleAdsBody() {
  return (
    <>
      <GoogleAdsLightBlockA />
      <GoogleAdsDarkBlockB />
      <GoogleAdsServicesSection />
      <WhyChooseGoogleAdsSection />
    </>
  );
}
