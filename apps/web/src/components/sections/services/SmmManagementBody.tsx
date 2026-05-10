/* eslint-disable @next/next/no-img-element */
/**
 * Social Media Management body — Figma node 834:38964.
 *
 * Layout uses 4 outer panels packing 8 sub-sections:
 *  A. Light rounded panel (gap-100):
 *     A1. Professional Social Media Management Across Channels (video
 *         left + 3-paragraph body + black CTA right)
 *     A2. What Is Social Media Management? (heading-left / 3-paragraph
 *         body + black CTA right)
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. What Does Social Media Management Involve? (centered intro +
 *         3 transparent gradient-check cards 3-col with 32px icons +
 *         white body + gradient CTA)
 *     B2. Organic vs. Paid Social: What's the Difference? (centered
 *         4-line intro + 2 dark cards with `Best for:` bullet lists +
 *         gradient CTA)
 *     B3. Why You Need Professional Social Media Management (6
 *         numbered cards 3×2 + gradient CTA)
 *  C. Light rounded panel (gap-100):
 *     C1. Social Media Marketing Platforms We Manage (8 platform-icon
 *         cards 4×2 + black CTA)
 *     C2. WellsGroup Social Media Management Services (9 unnumbered
 *         cards 3×3 + black CTA)
 *  D. Dark rounded — Why Choose WellsGroup For Social Media Management
 *     Services? (2-line H2 + 6 numbered cards 3×2 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Professional Social Media Management Across Channels ==============

function ProfessionalChannelsBlock() {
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
          <source
            src="/videos/smm-mgmt-professional.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Professional Social Media Management Across Channels
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Are your social media community management efforts falling short of expectations? Social media today is a pay‑to‑play environment that demands a cohesive strategy, consistent commitment, and a well‑defined budget."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Organic outreach alone is no longer enough — getting your content in front of the right audience requires smart ad investment and platform‑specific execution."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup helps you build direct connections with your audience, strengthen engagement, and convert followers into loyal clients. Our strategy‑first approach ensures campaigns are designed to increase and sustain market interest across every major channel."
            }
          </p>
        </div>
        <BlackCtaButton>Manage My Social Media</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. What Is Social Media Management? ==============

function WhatIsSmmManagementBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        What Is Social Media Management?
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#333]">
            Custom Strategies That Promote Stellar Customer Engagement
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Social media management covers planning, creating, publishing, and optimizing content across platforms. It requires audits, audience research, and consistent execution to foster connection, communication, and community."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "At WellsGroup, we take a holistic approach, blending organic and paid solutions to deliver efficient, profitable results."
            }
          </p>
        </div>
        <BlackCtaButton>Boost Visibility Overnight</BlackCtaButton>
      </div>
    </div>
  );
}

function SmmMgmtLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <ProfessionalChannelsBlock />
      <WhatIsSmmManagementBlock />
    </section>
  );
}

// ============== B1. What Does SMM Involve? — 3 transparent gradient-check cards ==============

const involveCards = [
  {
    title: "Strategy Creation",
    body: "Every successful campaign begins with a roadmap. WellsGroup defines clear business goals, identifies the platforms that best align with your audience, and sets measurable KPIs to track success. This ensures your social media efforts are not random posts, but purpose‑built strategies designed to grow awareness, engagement, and conversions.",
  },
  {
    title: "Inbound Engagement Monitoring",
    body: "Social media is a two‑way conversation. WellsGroup actively manages comments, messages, and interactions to keep your audience engaged. By fostering dialogue and responding promptly, we help brands build authentic relationships that translate into loyalty and long‑term trust.",
  },
  {
    title: "Analytics Monitoring",
    body: "Data is the backbone of modern marketing. WellsGroup continuously tracks performance metrics — from reach and impressions to engagement and conversions. These insights allow us to refine campaigns in real time, ensuring your brand achieves consistent growth and optimized ROI across both organic and paid efforts.",
  },
] as const;

function WhatDoesSmmInvolveBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          What Does Social Media Management Involve?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
          {
            "Effective social media management is more than just posting content — it’s about creating a structured, data‑driven system that ensures every interaction strengthens your brand presence and drives measurable results. WellsGroup integrates three critical processes to maximize impact across the world’s biggest platforms:"
          }
        </p>
      </div>
      <ul className="flex gap-[24px] items-start justify-center w-full">
        {involveCards.map((card) => (
          <li
            key={card.title}
            className="flex flex-col flex-1 gap-[12px] items-start"
          >
            <GradientCheckIcon size={32} />
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
              {card.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[14px] text-white">
              {card.body}
            </p>
          </li>
        ))}
      </ul>
      <GradientCtaButton darkSurface>Build My Social Media Plan</GradientCtaButton>
    </div>
  );
}

// ============== B2. Organic vs. Paid Social ==============

const organicBullets = [
  "Improving Brand Discoverability",
  "Creating And Nurturing Communities",
  "Reaching Consumers In The Research Phase",
  "Retaining Customers And Building Loyalty",
] as const;

const paidBullets = [
  "Driving Traffic To Your Website",
  "Generating Leads Through Landing Pages",
  "Reaching Audiences Ready To Purchase",
  "Supporting SEM And eCommerce Campaigns",
] as const;

function OrganicVsPaidBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[48px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Organic vs. Paid Social: What’s the Difference?
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[120px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Choose The Right Channels And Tactics That Work For You
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "When it comes to social media, the question isn’t whether you should use organic or paid strategies — it’s how to combine them effectively. WellsGroup helps you understand the strengths of each approach and designs a balanced plan that maximizes reach, engagement, and ROI."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "While organic and paid social are distinct, they work best as complementary parts of a complete strategy. Organic builds trust and community, while paid accelerates visibility and conversions. Together, they ensure your brand stays relevant and competitive across platforms."
            }
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Organic Social Strategy
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-white">
            {
              "Organic social focuses on building awareness and nurturing relationships. It’s about authentic engagement and long‑term growth."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-white">
            Best for:
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
            {organicBullets.map((item) => (
              <li
                key={item}
                className="font-sans font-bold leading-[1.6] text-[16px] text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Paid Social Media Strategy
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-white">
            {
              "Paid social is about precision targeting and immediate impact. With ads and sponsored content, WellsGroup ensures your brand reaches the right audience at the right time."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-white">
            Best for:
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
            {paidBullets.map((item) => (
              <li
                key={item}
                className="font-sans font-bold leading-[1.6] text-[16px] text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
      <GradientCtaButton darkSurface>Grow My Social Media Presence</GradientCtaButton>
    </div>
  );
}

// ============== B3. Why You Need Professional Social Media Management ==============

const whyNeedSmmCards = [
  {
    number: "01",
    title: "Consistent Brand Presence",
    body: "Unified voice and visuals across platforms.",
  },
  {
    number: "02",
    title: "Increase Awareness & Reach",
    body: "Combine organic + paid for long‑term growth.",
  },
  {
    number: "03",
    title: "Save Time & Resources",
    body: "Outsource management to focus on operations.",
  },
  {
    number: "04",
    title: "Drive Traffic & Leads",
    body: "Convert engagement into qualified leads.",
  },
  {
    number: "05",
    title: "Keep Audience Engaged",
    body: "Interactive posts and timely responses.",
  },
  {
    number: "06",
    title: "Access Data‑Driven Insights",
    body: "Advanced tools for smarter decisions.",
  },
] as const;

function WhyNeedSmmBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Why You Need Professional Social Media Management
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          Online Solutions That Make Your Brand Stand Out
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {whyNeedSmmCards.slice(rowStart, rowStart + 3).map((card) => (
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
      <GradientCtaButton darkSurface>
        Drive Traffic With Smart Social Tactics
      </GradientCtaButton>
    </div>
  );
}

function SmmMgmtDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhatDoesSmmInvolveBlock />
      <OrganicVsPaidBlock />
      <WhyNeedSmmBlock />
    </section>
  );
}

// ============== C1. Platforms We Manage ==============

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

// ============== C2. WellsGroup Social Media Management Services ==============

const smmMgmtServices = [
  {
    title: "Social Media Marketing",
    body: "Tailored strategies to grow awareness and build authentic connections.",
  },
  {
    title: "Social Media Advertising",
    body: "Precision targeting with paid campaigns that maximize ROI.",
  },
  {
    title: "Social Media Brand Management",
    body: "Consistent brand identity and messaging across platforms.",
  },
  {
    title: "Follower Growth",
    body: "Proven tactics to expand your audience and community.",
  },
  {
    title: "Social Media SEO",
    body: "Keyword‑aligned content that boosts traffic and search visibility.",
  },
  {
    title: "Website Design & Development",
    body: "Seamless integration of social elements for stronger conversions.",
  },
  {
    title: "Video Production",
    body: "Engaging video content to tell your brand story.",
  },
  {
    title: "Content Writing",
    body: "High‑value posts and copywriting that capture attention.",
  },
  {
    title: "Reputation Management",
    body: "Active monitoring and engagement to protect and elevate your brand.",
  },
] as const;

function SmmMgmtServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup Social Media Management Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-line">
          {
            "WellsGroup combines digital and social media strategies to deliver end‑to‑end marketing solutions that amplify visibility,\ndrive engagement, and accelerate conversions. Our integrated approach ensures your brand thrives across every channel."
          }
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3, 6].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {smmMgmtServices.slice(rowStart, rowStart + 3).map((card) => (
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

function SmmMgmtLightBlockC() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <PlatformsBlock />
      <SmmMgmtServicesBlock />
    </section>
  );
}

// ============== D. Why Choose WellsGroup For Social Media Management Services? ==============

const whyChooseSmmMgmt = [
  {
    number: "01",
    title: "Custom Packages",
    body: "Tailored solutions aligned with your business model.",
  },
  {
    number: "02",
    title: "Human‑Driven AI",
    body: "Smarter data analysis combined with expert human insights.",
  },
  {
    number: "03",
    title: "No Long‑Term Contracts",
    body: "Flexible agreements built on proven results.",
  },
  {
    number: "04",
    title: "Dedicated Account Managers",
    body: "Specialists who understand your brand and audience.",
  },
  {
    number: "05",
    title: "Affordable Services",
    body: "Cost‑effective solutions for startups and enterprises.",
  },
  {
    number: "06",
    title: "Detailed Campaign Reports",
    body: "Transparent insights into engagement, reach, and ROI.",
  },
] as const;

function WhyChooseSmmMgmtSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup\nFor Social Media Management Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-line">
            {
              "Partnering with WellsGroup means gaining access to scalable solutions, transparent reporting, and expert guidance\nthat adapt to your business needs."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseSmmMgmt.slice(rowStart, rowStart + 3).map((card) => (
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

export function SmmManagementBody() {
  return (
    <>
      <SmmMgmtLightBlockA />
      <SmmMgmtDarkBlockB />
      <SmmMgmtLightBlockC />
      <WhyChooseSmmMgmtSection />
    </>
  );
}
