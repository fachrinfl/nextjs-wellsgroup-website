/* eslint-disable @next/next/no-img-element */
/**
 * Social Media Marketing body — Figma node 834:27376.
 *
 * Layout uses 5 outer panels packing 11 sub-sections:
 *  A. Light rounded panel (gap-100):
 *     A1. Drive Organic Growth With Smarter SMM Solutions (video left
 *         + 2-paragraph body right, no CTA)
 *     A2. How WellsGroup Transforms Engagement Into Measurable Success
 *         (heading-left / sub-line + body + black CTA right)
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. What Is Social Media Marketing? (centered intro + 4 gradient-
 *         check items in 2 columns + closing line, no CTA)
 *     B2. Benefits Of Social Media Marketing (centered intro + 9
 *         gradient-check `term → definition` items in 3 columns +
 *         gradient CTA)
 *     B3. WellsGroup Social Media Services (centered intro + 6
 *         numbered cards 3×2 + gradient CTA)
 *  C. Light rounded panel B (gap-100):
 *     C1. Social Media Marketing Platforms We Manage (centered intro +
 *         8 platform-icon cards 4×2 + black CTA)
 *     C2. Social Media Brand Management (heading-left / paragraph
 *         right, no CTA)
 *     C3. WellsGroup Integrated Digital and Social Media Marketing
 *         Services (centered 2-line H2 + 12 unnumbered cards 4×3 +
 *         black CTA)
 *  D. Dark rounded — Why Choose WellsGroup For SMM Services? (2-line
 *     H2 + 6 numbered cards 3×2 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Drive Organic Growth ==============

function DriveOrganicGrowthBlock() {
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
          <source src="/videos/smm-organic.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Drive Organic Growth With Smarter Social Media Marketing Solutions
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Is your business truly connecting with audiences on the world’s leading social platforms? WellsGroup helps brands build awareness, strengthen engagement, and create meaningful connections with customers and followers through strategic social media marketing (SMM)."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Whether you’re a startup, enterprise, or multi‑location company, our cost‑effective social media solutions deliver the traction you need to grow. With WellsGroup, your brand doesn’t just show up online."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. How WellsGroup Transforms Engagement ==============

function TransformEngagementBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        How WellsGroup Transforms Engagement Into Measurable Success
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#333]">
            From Follower Growth To Revenue Impact
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our campaigns go beyond vanity metrics. WellsGroup designs strategies that align with your business goals, whether building communities or driving direct sales. With platform‑specific tactics and creative storytelling, we ensure every interaction contributes to long‑term brand equity."
            }
          </p>
        </div>
        <BlackCtaButton>Boost Visibility Overnight</BlackCtaButton>
      </div>
    </div>
  );
}

function SmmLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <DriveOrganicGrowthBlock />
      <TransformEngagementBlock />
    </section>
  );
}

// ============== B1. What Is Social Media Marketing? ==============

const whatIsSmmCol1 = [
  "Establish Brand Recognition",
  "Capture Audience Attention",
] as const;

const whatIsSmmCol2 = [
  "Connect With Diverse Segments",
  "Boost Engagement And Loyalty",
] as const;

function WhatIsSmmBullet({ label }: { label: string }) {
  return (
    <li className="flex gap-[16px] items-center w-full">
      <div className="block shrink-0">
        <GradientCheckIcon />
      </div>
      <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
        {label}
      </p>
    </li>
  );
}

function WhatIsSmmBlock() {
  return (
    <div className="flex flex-col gap-[24px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
        What Is Social Media Marketing?
      </h2>
      <div className="flex flex-col gap-[16px] items-center w-full px-[80px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Stand Out In Crowded Feeds
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          {
            "Social media marketing leverages platforms like Facebook, Instagram, LinkedIn, and X to:"
          }
        </p>
      </div>
      <div className="flex gap-[12px] items-start justify-between w-full px-[180px]">
        <ul className="flex flex-col flex-1 gap-[12px]">
          {whatIsSmmCol1.map((item) => (
            <WhatIsSmmBullet key={item} label={item} />
          ))}
        </ul>
        <ul className="flex flex-col flex-1 gap-[12px]">
          {whatIsSmmCol2.map((item) => (
            <WhatIsSmmBullet key={item} label={item} />
          ))}
        </ul>
      </div>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
        {
          "With WellsGroup, your brand gains a dynamic, data‑driven plan that transforms customers into advocates."
        }
      </p>
    </div>
  );
}

// ============== B2. Benefits Of Social Media Marketing ==============

const benefitsCol1 = [
  "Better Online Exposure → Expand reach and generate more engagement.",
  "High Search Rankings → Social signals improve SEO visibility.",
  "Improved AI Visibility → Position your brand in AI‑driven search results.",
] as const;

const benefitsCol2 = [
  "Improved Customer Reach → Showcase products to audiences ready to convert.",
  "Specific Audience Targeting → Precision targeting by location, interests, and behavior.",
  "Enhanced Customer Trust → Build thought leadership and authentic connections.",
] as const;

const benefitsCol3 = [
  "Multiple Marketing Options → From Facebook to TikTok, maximize every channel.",
  "Increased Profitability → Cost‑effective campaigns that scale across markets.",
  "Complete Brand Control → Tailored strategies aligned with your budget and goals.",
] as const;

function BenefitsBullet({ label }: { label: string }) {
  return (
    <li className="flex gap-[16px] items-start w-full">
      <div className="block shrink-0 pt-[3px]">
        <GradientCheckIcon />
      </div>
      <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
        {label}
      </p>
    </li>
  );
}

function BenefitsOfSmmBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Benefits Of Social Media Marketing
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Better Brand Awareness Means Better Results
        </p>
      </div>
      <div className="flex gap-[48px] items-start w-full px-[16px]">
        <ul className="flex flex-col flex-1 gap-[12px]">
          {benefitsCol1.map((item) => (
            <BenefitsBullet key={item} label={item} />
          ))}
        </ul>
        <ul className="flex flex-col flex-1 gap-[12px]">
          {benefitsCol2.map((item) => (
            <BenefitsBullet key={item} label={item} />
          ))}
        </ul>
        <ul className="flex flex-col flex-1 gap-[12px]">
          {benefitsCol3.map((item) => (
            <BenefitsBullet key={item} label={item} />
          ))}
        </ul>
      </div>
      <GradientCtaButton darkSurface>Increase My Brand Engagement</GradientCtaButton>
    </div>
  );
}

// ============== B3. WellsGroup Social Media Services ==============

const smmServices = [
  {
    number: "01",
    title: "Custom Strategy Development",
    body: "Campaigns tailored to your goals and audience.",
  },
  {
    number: "02",
    title: "Platform Optimization",
    body: "Profiles optimized for branding, search, and conversion.",
  },
  {
    number: "03",
    title: "Content Creation",
    body: "Videos, carousels, stories, and infographics that engage.",
  },
  {
    number: "04",
    title: "Community Engagement",
    body: "Authentic interactions that build loyalty.",
  },
  {
    number: "05",
    title: "Analytics & Reporting",
    body: "Transparent insights into campaign performance.",
  },
  {
    number: "06",
    title: "Brand Sentiment Monitoring",
    body: "Protect and enhance your reputation online.",
  },
] as const;

function SmmServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          WellsGroup Social Media Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Complete Solutions For Businesses Of All Sizes
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {smmServices.slice(rowStart, rowStart + 3).map((card) => (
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
      <GradientCtaButton darkSurface>Fuel My Social Presence</GradientCtaButton>
    </div>
  );
}

function SmmDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhatIsSmmBlock />
      <BenefitsOfSmmBlock />
      <SmmServicesBlock />
    </section>
  );
}

// ============== C1. Social Media Marketing Platforms We Manage ==============

type PlatformCard = {
  iconSrc: string;
  iconAlt: string;
  title: string;
  body: string;
  whitePillBg?: boolean;
};

const platformCards: readonly PlatformCard[] = [
  {
    iconSrc: "/icons/social-platforms/facebook.png",
    iconAlt: "Facebook",
    title: "Facebook Marketing",
    body: "Low‑cost campaigns to expand reach and authority.",
  },
  {
    iconSrc: "/icons/social-platforms/twitter-x.png",
    iconAlt: "Twitter (X)",
    title: "Twitter (X) Marketing",
    body: "Organic + paid strategies to humanize your brand and generate traffic.",
  },
  {
    iconSrc: "/icons/social-platforms/instagram.png",
    iconAlt: "Instagram",
    title: "Instagram Marketing",
    body: "Sponsored ads, reels, and stories to build communities.",
  },
  {
    iconSrc: "/icons/social-platforms/linkedin.png",
    iconAlt: "LinkedIn",
    title: "LinkedIn Marketing",
    body: "Professional reputation building and B2B engagement.",
  },
  {
    iconSrc: "/icons/social-platforms/youtube.png",
    iconAlt: "YouTube",
    title: "YouTube Marketing",
    body: "Video campaigns that capture attention and drive conversions.",
  },
  {
    iconSrc: "/icons/social-platforms/pinterest.png",
    iconAlt: "Pinterest",
    title: "Pinterest Marketing",
    body: "Keyword‑optimized pins and CTAs to convert browsers into buyers.",
    whitePillBg: true,
  },
  {
    iconSrc: "/icons/social-platforms/snapchat.png",
    iconAlt: "Snapchat",
    title: "Snapchat Marketing",
    body: "Creative campaigns to attract new followers and boost engagement.",
  },
  {
    iconSrc: "/icons/social-platforms/tiktok.png",
    iconAlt: "TikTok",
    title: "TikTok Marketing",
    body: "Data‑driven strategies to maximize TikTok for Business.",
  },
];

function PlatformCardItem({ card }: { card: PlatformCard }) {
  return (
    <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[25px] rounded-[32px]">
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

function PlatformsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0a1f44] text-center">
          Social Media Marketing Platforms We Manage
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Surpass Your Competition By Reaching New Customers
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 4].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {platformCards.slice(rowStart, rowStart + 4).map((card) => (
              <PlatformCardItem key={card.title} card={card} />
            ))}
          </li>
        ))}
      </ul>
      <BlackCtaButton>Reach My Target Audience</BlackCtaButton>
    </div>
  );
}

// ============== C2. Social Media Brand Management ==============

function BrandManagementBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Social Media Brand Management
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          Connect With Your Target Audience Across Platforms
        </p>
      </div>
      <p className="flex-1 font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
        {
          "WellsGroup ensures your brand voice remains authentic, consistent, and engaging. Through audits, persona development, and cultural branding, we help you build a community of loyal customers and strengthen your competitive edge."
        }
      </p>
    </div>
  );
}

// ============== C3. WellsGroup Integrated Digital and Social Media Marketing Services ==============

const integratedServices = [
  {
    title: "Search Engine Optimization (SEO)",
    body: "Increase visibility with SEO‑optimized content that addresses customer search intent. From blogs to videos and infographics, we craft share‑worthy assets that boost organic traffic.",
  },
  {
    title: "Pay‑Per‑Click (PPC) Advertising",
    body: "Social media PPC impressions grow 20–30% year‑over‑year. WellsGroup leverages compelling visuals and captions to maximize ROAS and ensure ads reach high‑converting prospects.",
  },
  {
    title: "Website Design & Development",
    body: "Showcase social proof with embedded reviews, social feeds, and share icons. Our team optimizes branding and UX to convert visitors into customers.",
  },
  {
    title: "Video Production",
    body: "With video dominating global internet traffic, WellsGroup produces interviews, tutorials, and promotional content to strengthen engagement and storytelling.",
  },
  {
    title: "Email Marketing",
    body: "Integrated email + social strategies that nurture leads, highlight your profiles, and boost conversions.",
  },
  {
    title: "Content Writing",
    body: "Insightful, brand‑aligned copy across websites, blogs, and social platforms to convey your unique message.",
  },
  {
    title: "Online Reputation Management (ORM)",
    body: "Monitor conversations, encourage reviews, and protect your brand reputation with AI‑powered tools.",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    body: "Optimize landing pages, run split tests, and leverage multimedia content to increase conversion success.",
  },
  {
    title: "Link Building",
    body: "Expand reach through influencer collaborations, Pinterest strategies, and niche blogger networks.",
  },
  {
    title: "ADA Compliance Services",
    body: "Ensure accessibility with alt text, transcripts, captions, and inclusive content practices.",
  },
  {
    title: "Amazon Marketing",
    body: "Promote products across TikTok, Facebook, and Amazon with consistent, authentic messaging.",
  },
  {
    title: "eCommerce Marketing",
    body: "Drive traffic and sales with optimized product posts, Pinterest campaigns, and visual search dominance.",
  },
] as const;

function IntegratedServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center whitespace-pre-line">
          {
            "WellsGroup Integrated Digital and\nSocial Media Marketing Services"
          }
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-line">
          {
            "WellsGroup combines digital and social media strategies to deliver end‑to‑end marketing solutions that amplify visibility,\ndrive engagement, and accelerate conversions. Our integrated approach ensures your brand thrives across every channel."
          }
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3, 6, 9].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {integratedServices.slice(rowStart, rowStart + 3).map((card) => (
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
  );
}

function SmmLightBlockC() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <PlatformsBlock />
      <BrandManagementBlock />
      <IntegratedServicesBlock />
    </section>
  );
}

// ============== D. Why Choose WellsGroup For SMM Services? ==============

const whyChooseSmm = [
  {
    number: "01",
    title: "Dedicated Account Managers",
    body: "Industry‑specific experts assigned to your brand.",
  },
  {
    number: "02",
    title: "Affordable Packages",
    body: "Scalable solutions tailored to your goals and budget.",
  },
  {
    number: "03",
    title: "No Long‑Term Contracts",
    body: "Flexible agreements built on proven results.",
  },
  {
    number: "04",
    title: "Detailed Campaign Reports",
    body: "Transparent insights into performance and ROI.",
  },
  {
    number: "05",
    title: "Human‑Driven AI",
    body: "AI precision combined with human creativity for authentic engagement.",
  },
  {
    number: "06",
    title: "Diverse Market Experience",
    body: "Expertise across B2B, B2C, startups, and enterprises.",
  },
] as const;

function WhyChooseSmmSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup\nFor Social Media Marketing Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Leverage Our Technical Expertise To Grow Your Client Base
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseSmm.slice(rowStart, rowStart + 3).map((card) => (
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

export function SmmBody() {
  return (
    <>
      <SmmLightBlockA />
      <SmmDarkBlockB />
      <SmmLightBlockC />
      <WhyChooseSmmSection />
    </>
  );
}
