/* eslint-disable @next/next/no-img-element */
/**
 * Enterprise Social Media Marketing body — Figma node 838:55454.
 *
 * Layout uses 4 outer panels packing 5 sub-sections:
 *  A. Light rounded panel (single sub-block):
 *     A1. Enterprise Social Media Marketing Solutions To Keep Your
 *         Company Spotlighted (video left + 3-paragraph body +
 *         black CTA "Boost My Online Presence")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. Enterprise Social Media Advertising vs. Marketing
 *         (centered H2 + sub-headline + intro + 2 comparison cards
 *         side-by-side + closing single-line paragraph, NO CTA)
 *     B2. Achieve Unprecedented Growth With WellsGroup
 *         (heading-left + sub-headline + 2-paragraph body+CTA-right
 *         + gradient CTA "Get My Free Proposal")
 *  C. Light rounded panel:
 *     C1. WellsGroup Franchise Social Media Services (Figma copy
 *         bug: H2 + intro both say "franchise" — verbatim duplicate
 *         of the Franchise SMM sister page) — 9 unnumbered cards
 *         3×3 + black CTA "Get My Free Proposal"
 *  D. Dark rounded — Why Choose WellsGroup For Enterprise Social
 *     Media Management Services? (6 numbered cards 3×2 + gradient
 *     CTA "Partner With WellsGroup"). H2 preserves Figma copy bug
 *     ("Management" instead of "Marketing"); card 5 title preserves
 *     Figma typo "In‑Depth DSophisticated Tools".
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Enterprise SMM Solutions ==============

function SpotlightedSolutionsBlock() {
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
          <source src="/videos/enterprise-smm-spotlighted.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start">
        <div className="flex flex-col gap-[24px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Enterprise Social Media Marketing Solutions To Keep Your Company
            Spotlighted
          </h2>
          <div className="flex flex-col gap-[16px] w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "With billions of users spending hours daily on social media, the opportunity for enterprises to connect with audiences is massive. The challenge is ensuring your social media efforts keep pace with your growing business and diverse customer base."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "WellsGroup delivers scalable enterprise social media marketing solutions that help large organizations maintain a robust online presence. Whether through organic campaigns or paid promotions, we empower enterprises to market offerings, share thought leadership, and run targeted ads across platforms like Meta, Instagram, X, and LinkedIn."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Our strategies are designed to keep your brand top‑of‑mind, improve visibility, and strengthen integrity in competitive markets. By working at both corporate and individual levels, WellsGroup implements campaigns that drive brand engagement and measurable sales growth."
              }
            </p>
          </div>
        </div>
        <BlackCtaButton>Boost My Online Presence</BlackCtaButton>
      </div>
    </div>
  );
}

function EnterpriseSmmLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <SpotlightedSolutionsBlock />
    </section>
  );
}

// ============== B1. Advertising vs. Marketing ==============

const advertisingVsMarketingCards = [
  {
    title: "Enterprise Social Media Marketing",
    body: "Organic tactics like storytelling, engagement, and SEO signals that build genuine connections and long‑term brand equity.",
  },
  {
    title: "Enterprise Social Media Advertising",
    body: "Paid campaigns with precise targeting, instant reach, and measurable conversions.",
  },
] as const;

function AdvertisingVsMarketingBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[32px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Enterprise Social Media Advertising vs. Marketing
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center">
            Choosing The Right Strategy For Growth
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Both advertising and marketing are essential, but each serves a
            distinct purpose:
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {advertisingVsMarketingCards.map((card) => (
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
        WellsGroup combines both approaches to deliver sustainable growth and
        immediate impact, ensuring enterprises maximize ROI across every
        channel.
      </p>
    </div>
  );
}

// ============== B2. Achieve Unprecedented Growth ==============

function AchieveGrowthBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          Achieve Unprecedented Growth With WellsGroup
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          {"Data‑Driven Strategies For Enterprise Success"}
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Choosing the right enterprise social strategy requires deep market understanding and platform expertise. WellsGroup identifies the right platforms, researches trends, analyzes data, and implements campaigns that balance organic reach with paid performance."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Whether your goal is increasing conversions or strengthening brand visibility, our experts leverage best practices to put your brand where your audience is."
            }
          </p>
        </div>
        <GradientCtaButton darkSurface>Get My Free Proposal</GradientCtaButton>
      </div>
    </div>
  );
}

function EnterpriseSmmDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <AdvertisingVsMarketingBlock />
      <AchieveGrowthBlock />
    </section>
  );
}

// ============== C. Services 9×3 (verbatim Franchise copy) ==============

const enterpriseServices: ReadonlyArray<{ title: string; body: string }> = [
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

function EnterpriseServicesSection() {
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
              {enterpriseServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseEnterprise = [
  {
    number: "01",
    title: "Market Research ",
    body: "Understand customer needs and behaviors.",
  },
  {
    number: "02",
    title: "A/B Testing ",
    body: "Optimize content and ads for maximum engagement.",
  },
  {
    number: "03",
    title: "Enterprise Social Media Monitoring ",
    body: "Track mentions, reviews, and competitor activity.",
  },
  {
    number: "04",
    title: "Omnichannel Approach ",
    body: "Ensure consistent experiences across social, web, and email.",
  },
  {
    number: "05",
    title: "In‑Depth DSophisticated Tools ",
    body: "Advanced analytics for insights and trend anticipation.",
  },
  {
    number: "06",
    title: "Proprietary Data Solutions ",
    body: "Real‑time tracking and performance optimization.",
  },
] as const;

function WhyChooseEnterpriseSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Enterprise Social Media Management Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "With years of experience managing enterprise campaigns, WellsGroup delivers cohesive strategies, \nadvanced tools, and measurable outcomes."
            }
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

export function SmmEnterpriseBody() {
  return (
    <>
      <EnterpriseSmmLightBlockA />
      <EnterpriseSmmDarkBlockB />
      <EnterpriseServicesSection />
      <WhyChooseEnterpriseSection />
    </>
  );
}
