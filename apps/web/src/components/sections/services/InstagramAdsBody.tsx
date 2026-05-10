/* eslint-disable @next/next/no-img-element */
/**
 * Instagram Advertising body — Figma node 869:42076.
 *
 * Layout: 4 outer panels packing 7 sub-sections — structurally
 * similar to the Twitter (X) / LinkedIn / Facebook Advertising sister
 * pages, with two notable differences flagged inline:
 *  • Sec 8 services grid is 6 cards in 2×3 (sister pages ship 9
 *    cards 3×3).
 *  • Sec 6 item 3 description ends with a trailing double period
 *    (`Instagram..`) — preserved verbatim from Figma.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. Engage, Grow And Convert (image left + 4-paragraph body,
 *         NO CTA)
 *     A2. How WellsGroup Helps Brands Grow (heading + sub +
 *         3 gradient-check items + black CTA
 *         "Launch Instagram Ad Campaigns")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. What Is Instagram Advertising? (heading-left + 2¶, NO CTA)
 *     B2. Why Your Business Needs Instagram Advertising
 *         (centered + 6 "Title → desc" gradient-check items 2×3 +
 *         gradient CTA "Run Targeted Campaigns")
 *     B3. WellsGroup Instagram Advertising Process
 *         (3 numbered cards 1×3 + gradient CTA "Book a Consultation")
 *  C. Light rounded panel B:
 *     C1. WellsGroup Instagram Advertising Services (6 unnumbered
 *         cards 2×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Instagram Advertising
 *     (6 numbered cards 3×2 + gradient CTA "Partner With WellsGroup").
 *     H2 omits the trailing `Services?` suffix that the X / FB
 *     siblings have.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Engage, Grow And Convert ==============

function EngageGrowConvertBlock() {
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
          <source src="/videos/ig-ads-engage.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Engage, Grow And Convert
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"With Impact‑Driven Ad Campaigns By WellsGroup."}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Don’t let poorly executed Instagram campaigns drain your budget or undermine your marketing efforts. WellsGroup helps you maximize return on ad spend (ROAS) with results‑driven Instagram advertising services."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "We leverage data‑driven targeting to ensure you’re not overspending on low‑performing ads. Beyond paid advertising, WellsGroup takes a holistic approach by combining strategic ad campaigns with organic growth initiatives — delivering consistent engagement and sustainable results."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Your brand can achieve so much more online. WellsGroup shows you how to turn ad spend into measurable growth and build long‑term success on one of today’s most powerful platforms."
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
    title: "Boost Followers",
    body: "Engaging content that strengthens brand presence and drives profitable interactions.",
  },
  {
    title: "Increase Engagement",
    body: "Tailored strategies that deliver exponential growth in impressions and interactions.",
  },
  {
    title: "Drive Conversions",
    body: "Targeted ads and follower growth campaigns that generate valuable leads year over year.",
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
            Optimize Ad Spend And Maximize ROI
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
        <BlackCtaButton>Launch Instagram Ad Campaigns</BlackCtaButton>
      </div>
    </div>
  );
}

function IgAdsLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <EngageGrowConvertBlock />
      <HowWellsGroupHelpsBlock />
    </section>
  );
}

// ============== B1. What Is Instagram Advertising? ==============

function WhatIsIgAdsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          What Is Instagram Advertising?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          Put Your Brand Front And Center
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "With billions of active users, Instagram advertising offers unmatched opportunities to showcase your brand. Ads appear seamlessly in feeds, Stories, Reels, and Explore pages — making them a natural part of the user experience."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Unlike organic posts, Instagram ads include direct links to your website, DM, or account, driving real conversions and measurable ROI."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Why Your Business Needs Instagram Advertising ==============

const whyBusinessNeedsIgItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Versatility → Reach audiences across age groups and interests.",
      "Low Barrier To Entry → Flexible budgets make advertising accessible to all businesses.",
      "Smart Targeting → Demographic, interest, and behavior‑based targeting powered by Facebook data to target audiences on Instagram..",
    ],
    [
      "Limitless Engagement → Interactive features like polls, questions, and shopping tags.",
      "Performance Tracking → Built‑in analytics to optimize campaigns in real time.",
      "Influencer Partnerships → Collaborations that build trust and expand reach.",
    ],
  ] as const;

function WhyBusinessNeedsIgBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs Instagram Advertising
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-white text-center">
            Increase Visibility. Boost Conversions.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {
              "Instagram advertising is a cost‑effective way to grow your following and foster community. \nWellsGroup helps you leverage:"
            }
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-start w-full">
        {whyBusinessNeedsIgItems.map((col, idx) => (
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

// ============== B3. Instagram Advertising Process — 3 numbered cards ==============

const igProcessCards = [
  {
    number: "01",
    title: "Research & Strategy ",
    body: "Market insights and tailored campaign planning.",
  },
  {
    number: "02",
    title: "Develop & Execute ",
    body: "Creative ads and compelling copy that capture attention.",
  },
  {
    number: "03",
    title: "Optimize ",
    body: "Real‑time adjustments to maximize ROI.",
  },
] as const;

function InstagramProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          WellsGroup Instagram Advertising Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Gain Maximum Exposure In Three Easy Steps
        </p>
      </div>
      <div className="flex gap-[32px] items-stretch justify-center w-full">
        {igProcessCards.map((card) => (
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

function IgAdsDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhatIsIgAdsBlock />
      <WhyBusinessNeedsIgBlock />
      <InstagramProcessBlock />
    </section>
  );
}

// ============== C. Instagram Advertising Services — 6 cards 2×3 ==============

const igAdsServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Strategic Planning ",
    body: "Market research and campaign audits to identify opportunities and craft tailored strategies.",
  },
  {
    title: "Ad Creation ",
    body: "Scroll‑stopping visuals and persuasive copy that reflect your brand values.",
  },
  {
    title: "Campaign Management ",
    body: "Comprehensive oversight, real‑time monitoring, and continuous optimization.",
  },
  {
    title: "A/B Testing ",
    body: "Rigorous testing of creatives, copy, and targeting for better ROI.",
  },
  {
    title: "Retargeting",
    body: "Personalized ads to re‑engage warm leads and guide them through the funnel.",
  },
  {
    title: "Video Production & Photography ",
    body: "High‑quality branded content that captivates audiences and builds trust.",
  },
];

function InstagramServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Instagram Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "Amplify Your Social Presence And Generate Measurable Results\nWellsGroup helps brands stand out on Instagram with end‑to‑end advertising solutions designed to drive engagement, \nconversions, and sustainable growth."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {igAdsServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseIg = [
  {
    number: "01",
    title: "Clear Project Scope",
    body: "Transparent objectives, strategies, and expected outcomes.",
  },
  {
    number: "02",
    title: "No Surprises",
    body: "Honest communication and zero hidden fees.",
  },
  {
    number: "03",
    title: "Comprehensive Solutions ",
    body: "Beyond ads, WellsGroup offers full digital marketing support.",
  },
  {
    number: "04",
    title: "Social Media Experts ",
    body: "Experienced professionals who stay ahead of trends and algorithms.",
  },
  {
    number: "05",
    title: "Analytics & Reporting ",
    body: "Clear insights into performance and ROI.",
  },
  {
    number: "06",
    title: "Dedicated Account Manager ",
    body: "Personalized support to keep campaigns aligned with growth goals.",
  },
] as const;

function WhyChooseIgAdsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Instagram Advertising"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Streamline Your Ad Creation And Management Process\nPartnering with WellsGroup means gaining:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseIg.slice(rowStart, rowStart + 3).map((card) => (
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

export function InstagramAdsBody() {
  return (
    <>
      <IgAdsLightBlockA />
      <IgAdsDarkBlockB />
      <InstagramServicesSection />
      <WhyChooseIgAdsSection />
    </>
  );
}
