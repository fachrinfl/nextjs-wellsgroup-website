/* eslint-disable @next/next/no-img-element */
/**
 * Social Media Advertising body — Figma node 838:68304.
 *
 * Layout: 6 outer panels packing 9 sub-sections (10 if counting Hero):
 *  A. Light rounded panel (gap-100):
 *     A1. Generate Higher Conversions Month Over Month
 *         (image left + heading-only-block + 3-paragraph body, NO CTA;
 *         H2 uses navy `#0a1f44`)
 *     A2. What Is Social Media Advertising?
 *         (heading-left + body+CTA-right; black CTA
 *         "Connect With High‑Converting Customers")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. Advertising vs. Organic Marketing — centered + 2 dark cards
 *         + closing paragraph, NO CTA
 *     B2. Why Your Business Needs Social Media Advertising — centered
 *         + 9 gradient-check items 3×3 + gradient CTA
 *         "Ramp Up My Conversion Rates"
 *     B3. How To Develop a Winning Social Media Advertising Strategy
 *         — centered + 6 unnumbered cards 3+3 + gradient CTA
 *         "Accelerate My Business Growth"
 *  C. Light rounded panel B:
 *     C1. How To Choose The Best Social Media Advertising Partner —
 *         9 unnumbered cards 3×3 + black CTA "Dominate Social Media"
 *  D. Dark rounded (gap-84):
 *     D1. How WellsGroup Helps Your Business Manage Social Ads — 7
 *         platform cards 4+3 layout + gradient CTA
 *         "Turn Engagement Into Revenue". Reddit replaces sister
 *         pages' Snapchat/Nextdoor.
 *  E. Light rounded panel C:
 *     E1. WellsGroup Paid Social Media Advertising Services — 9
 *         unnumbered cards 3×3 + black CTA "Get My Free Proposal"
 *  F. Dark rounded — Why Choose WellsGroup For Social Media
 *     Advertising Services? (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup")
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Generate Higher Conversions ==============

function GenerateHigherConversionsBlock() {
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
          <source src="/videos/sma-conversions.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0a1f44]">
          Generate Higher Conversions Month Over Month
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Experiencing a decline in organic reach and conversions? WellsGroup’s growth‑driven paid social media advertising solutions strengthen your brand’s visibility and deliver targeted results month after month."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our comprehensive approach combines platform‑specific expertise, AI‑powered targeting, and continuous optimization to maximize your advertising ROI."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Partner with WellsGroup and position your brand directly in front of high‑converting prospects, ensuring every campaign drives measurable growth and sustainable success."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. What Is Social Media Advertising? ==============

function WhatIsSmaBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is Social Media Advertising?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          {"Generate High‑Converting Leads With Intelligent Targeting"}
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Social media advertising, also known as paid social, is one of the most cost‑effective ways to boost conversions. WellsGroup helps you run sponsored content and paid ads across platforms like Facebook, Instagram, LinkedIn, TikTok, Pinterest, X, and Reddit."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Unlike other digital methods, you only pay for clicks or impressions, making it a high‑ROI strategy. With precise targeting based on demographics, interests, and behaviors, WellsGroup ensures your ads reach the right audience at the right time."
            }
          </p>
        </div>
        <BlackCtaButton>
          {"Connect With High‑Converting Customers"}
        </BlackCtaButton>
      </div>
    </div>
  );
}

function SmaLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <GenerateHigherConversionsBlock />
      <WhatIsSmaBlock />
    </section>
  );
}

// ============== B1. Advertising vs. Organic Marketing ==============

const advertisingVsOrganicCards = [
  {
    title: "Social Media Marketing",
    body: "Organic, unpaid initiatives that build brand recognition and engagement.",
  },
  {
    title: "Paid Social Advertising",
    body: "Targeted campaigns that deliver instant reach, measurable ROI, and conversions.",
  },
] as const;

function AdvertisingVsOrganicBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Advertising vs. Organic Marketing
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center px-[120px]">
          {"Drive Quick, Targeted Results While Building Long‑Term Trust"}
        </p>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {advertisingVsOrganicCards.map((card) => (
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
      <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center px-[120px]">
        {
          "WellsGroup combines both strategies to maximize impact — building authentic engagement organically while using paid ads to accelerate growth and conversions."
        }
      </p>
    </div>
  );
}

// ============== B2. Why Your Business Needs SMA — 9 gradient-check 3×3 ==============

const whyBusinessNeedsItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Increase Follower Growth",
      "Boost Organic Posts",
      "Ramp Up Website Conversions",
    ],
    [
      "Drive More Clicks And Views",
      "Attract Qualified Leads",
      "Gain Actionable Insights",
    ],
    [
      "Offer A Clear Value Proposition",
      "Generate Direct Sales",
      "Allocate Spending Wisely",
    ],
  ] as const;

function WhyBusinessNeedsSmaBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-[650px]">
          Why Your Business Needs Social Media Advertising
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[80px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center">
            Save Time, Effort, And Money While Maximizing Visibility
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Paid social advertising is essential for enterprises, franchises,
            and growing brands. WellsGroup helps you:
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-start px-[16px] w-full">
        {whyBusinessNeedsItems.map((col, idx) => (
          <ul key={idx} className="flex flex-col flex-1 gap-[12px] items-start">
            {col.map((label) => (
              <li
                key={label}
                className="flex gap-[16px] items-center"
              >
                <GradientCheckIcon />
                <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <GradientCtaButton darkSurface>Ramp Up My Conversion Rates</GradientCtaButton>
    </div>
  );
}

// ============== B3. How To Develop a Winning SMA Strategy — 6 cards 3+3 ==============

const developStrategyCards: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Audience Research & Segmentation",
    body: "We use advanced tools to create precise audience segments based on interests, behaviors, and purchase intent, ensuring campaigns reach users most likely to convert.",
  },
  {
    title: "Competitive Analysis",
    body: "Our specialists audit your industry, analyze competitor tactics, and identify performance gaps to position your brand ahead of the competition.",
  },
  {
    title: "Platform Selection ",
    body: "Not every platform delivers the same ROI. We match your audience and objectives with the right channels to maximize results.",
  },
  {
    title: "Budget Allocation ",
    body: "Performance‑based spending caps and real‑time monitoring ensure ad budgets are directed toward high‑performing campaigns.",
  },
  {
    title: "Creative Development",
    body: "From static graphics to video ads and carousel designs, our creative assets are tailored to attract attention and compel action.",
  },
  {
    title: "Performance Benchmarking ",
    body: "We track CTR, ROAS, and engagement monthly, refining strategies to consistently outperform previous results.",
  },
];

function DevelopWinningStrategyBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
          {"How To Develop a Winning \nSocial Media Advertising Strategy"}
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
          {
            "A strong social media advertising strategy transforms impressions into measurable growth. \nWhether you’re running video ads or follower growth campaigns, success begins with a data‑driven approach."
          }
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {developStrategyCards.slice(rowStart, rowStart + 3).map((card) => (
              <article
                key={card.title}
                className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[25px] rounded-[32px] self-stretch"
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
      <GradientCtaButton darkSurface>Accelerate My Business Growth</GradientCtaButton>
    </div>
  );
}

function SmaDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <AdvertisingVsOrganicBlock />
      <WhyBusinessNeedsSmaBlock />
      <DevelopWinningStrategyBlock />
    </section>
  );
}

// ============== C. How To Choose The Best SMA Partner — 9 cards 3×3 ==============

const howToChooseCards: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Proven Multi‑Platform Expertise",
    body: "Strategies tailored for each channel to maximize ROI.",
  },
  {
    title: "Specialized Facebook Advertising",
    body: "Full‑service management for targeted, conversion‑driven campaigns.",
  },
  {
    title: "Instagram & Twitter Experience",
    body: "Visually engaging ads and real‑time campaigns that boost visibility.",
  },
  {
    title: "Data‑Driven Strategy ",
    body: "Analytics and AI‑powered optimization for stronger returns.",
  },
  {
    title: "Pinterest & TikTok Capabilities",
    body: "Compelling visuals and storytelling to enhance brand relatability.",
  },
  {
    title: "Transparent Pricing & Reporting",
    body: "Clear budgets and detailed reports for full accountability.",
  },
  {
    title: "Strategic Creative Development ",
    body: "Ads designed to fit seamlessly into your broader marketing strategy.",
  },
  {
    title: "Comprehensive Management Support",
    body: "Alignment between organic posts and paid campaigns.",
  },
  {
    title: "Cross‑Industry Success ",
    body: "Proven results applied across diverse sectors.",
  },
];

function HowToChooseSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            How To Choose The Best Social Media Advertising Partner
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "See Profitable Results From Every Click\nSelecting the right agency can significantly influence your digital performance. \nWellsGroup stands out with:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[32px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[32px] items-stretch justify-center w-full"
            >
              {howToChooseCards.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[25px] rounded-[32px] self-stretch"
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
        <BlackCtaButton>Dominate Social Media</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. How WellsGroup Helps Manage Social Ads — 7 platform cards 4+3 ==============

type SmaPlatformCard = {
  iconSrc: string;
  iconAlt: string;
  title: React.ReactNode;
  body: string;
  whitePillBg?: boolean;
};

const smaPlatformCards: readonly SmaPlatformCard[] = [
  {
    iconSrc: "/icons/social-platforms/facebook.png",
    iconAlt: "Facebook",
    title: "Facebook Advertising",
    body: "Data‑backed campaigns that reach your ideal audience at every stage of the buying journey, driving higher clicks and conversions.",
  },
  {
    iconSrc: "/icons/social-platforms/instagram.png",
    iconAlt: "Instagram",
    title: "Instagram Advertising",
    body: "Scroll‑stopping visuals and optimized ad schedules for peak engagement, ensuring your campaigns deliver measurable results.",
  },
  {
    iconSrc: "/icons/social-platforms/twitter-x.png",
    iconAlt: "Twitter (X)",
    title: "Twitter (X) Advertising",
    body: "Persuasive ads with A/B testing and proven targeting methods to boost visibility and engagement in real‑time conversations.",
  },
  {
    iconSrc: "/icons/social-platforms/linkedin.png",
    iconAlt: "LinkedIn",
    title: "LinkedIn Advertising",
    body: "Targeted B2B campaigns that build authority, engage decision‑makers, and align with enterprise growth goals.",
  },
  {
    iconSrc: "/icons/social-platforms/tiktok.png",
    iconAlt: "TikTok",
    title: (
      <span className="whitespace-pre-wrap">{"TikTok \nAdvertising "}</span>
    ),
    body: "Creative, case‑by‑case campaigns that humanize your brand and connect with lifestyle audiences.",
  },
  {
    iconSrc: "/icons/social-platforms/pinterest.png",
    iconAlt: "Pinterest",
    title: "Pinterest Advertising",
    body: "High‑intent ad placements that influence buyers early in their journey.",
    whitePillBg: true,
  },
  {
    iconSrc: "/icons/social-platforms/reddit.png",
    iconAlt: "Reddit",
    title: "Reddit Advertising ",
    body: "Community‑driven campaigns that build credibility and loyalty within niche audiences.",
  },
];

function SmaPlatformCardItem({ card }: { card: SmaPlatformCard }) {
  return (
    <article className="bg-[#333] flex flex-col gap-[12px] items-start p-[25px] rounded-[32px] self-stretch w-full h-full">
      {card.whitePillBg ? (
        <div className="bg-white flex items-center justify-center rounded-[48px] size-[48px] shrink-0">
          <img
            alt={card.iconAlt}
            src={card.iconSrc}
            className="block size-[36px] object-contain"
          />
        </div>
      ) : (
        <img
          alt={card.iconAlt}
          src={card.iconSrc}
          className="block size-[48px] object-contain shrink-0"
        />
      )}
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {card.title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {card.body}
      </p>
    </article>
  );
}

function ManageSocialAdsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[84px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[48px] items-center w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
              How WellsGroup Helps Your Business Manage Social Ads
            </h2>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
              {
                "WellsGroup is a trusted partner in conversion‑centric social media advertising, giving you complete control over ad budgets \nand audience targeting to maximize campaign impact. Our strategies are designed to position \nyour brand directly in front of the audiences most likely to convert."
              }
            </p>
          </div>
          <div className="flex flex-col gap-[32px] w-full">
            <div className="flex gap-[48px] items-stretch justify-center w-full">
              {smaPlatformCards.slice(0, 4).map((card) => (
                <div
                  key={card.iconAlt}
                  className="flex-[1_0_0] flex"
                >
                  <SmaPlatformCardItem card={card} />
                </div>
              ))}
            </div>
            <div className="flex gap-[48px] items-stretch justify-center w-full">
              {smaPlatformCards.slice(4, 7).map((card) => (
                <div key={card.iconAlt} className="w-[284px] flex">
                  <SmaPlatformCardItem card={card} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <GradientCtaButton darkSurface>Turn Engagement Into Revenue</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== E. Paid Social Media Advertising Services — 9 cards 3×3 ==============

const paidSmaServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Social Media Marketing",
    body: "Organic campaigns to complement paid ads and boost CRO.",
  },
  {
    title: "Social Media Management",
    body: "End‑to‑end campaign oversight, monitoring, and optimization.",
  },
  {
    title: "Social Media Brand Management ",
    body: "Unified brand voice and visuals across platforms.",
  },
  {
    title: "Media Production ",
    body: "Video ads, product photography, and motion graphics that capture attention.",
  },
  {
    title: "Social Media SEO ",
    body: "Boost website content visibility through targeted promotions.",
  },
  {
    title: "Website Design & Development",
    body: "Seamless integration of social features and optimized user experience.",
  },
  {
    title: "Video Production",
    body: "Mobile‑optimized, short‑form ads designed for maximum engagement.",
  },
  {
    title: "Content Writing ",
    body: "Audience‑focused copy that cements your brand as the go‑to authority.",
  },
  {
    title: "Reputation Management ",
    body: "AI‑powered monitoring and proactive review management.",
  },
];

function PaidSmaServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Paid Social Media Advertising Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Expert Support To Achieve Your Growth Goals
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {paidSmaServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== F. Why Choose WellsGroup ==============

const whyChooseSma = [
  {
    number: "01",
    title: "Human‑Driven AI ",
    body: "Data‑backed targeting and creative optimization.",
  },
  {
    number: "02",
    title: "Campaign Tracking & Reporting",
    body: "Transparent, real‑time performance monitoring.",
  },
  {
    number: "03",
    title: "No Long‑Term Contracts ",
    body: "Flexible budgets aligned with growth goals.",
  },
  {
    number: "04",
    title: "Affordable Services ",
    body: "Cost‑effective solutions for all business sizes.",
  },
  {
    number: "05",
    title: "Cross‑Industry Experience ",
    body: "Proven success across diverse markets.",
  },
  {
    number: "06",
    title: "Dedicated Strategists",
    body: "Expert oversight for multi‑platform campaigns.",
  },
] as const;

function WhyChooseSmaSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Social Media Advertising Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {
              "Increase Leads, Signups, And Sales\nWellsGroup combines human expertise with AI‑powered insights to deliver campaigns that convert."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseSma.slice(rowStart, rowStart + 3).map((card) => (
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

export function SmaBody() {
  return (
    <>
      <SmaLightBlockA />
      <SmaDarkBlockB />
      <HowToChooseSection />
      <ManageSocialAdsSection />
      <PaidSmaServicesSection />
      <WhyChooseSmaSection />
    </>
  );
}
