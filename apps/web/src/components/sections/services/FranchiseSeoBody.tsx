/* eslint-disable @next/next/no-img-element */
/**
 * Franchise SEO body — Figma node 720:26967.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` with `gap-[100px]` between
 *     two stacked sub-blocks:
 *      A1. Harness the Power of Franchise SEO — looping video left,
 *          intro + lead-in + 4 single-line bullets + closing + black
 *          CTA right.
 *      A2. Take Advantage of Millions of Marketing Opportunities —
 *          two-col (heading + sub-paragraph left, bold lead-in + 3
 *          single-line bullets + closing + black CTA right).
 *  B. Dark `bg-[#0f0f0f] py-[100px]` with `gap-[100px]` between three
 *     stacked sub-blocks (Niche Markets intro / 8-card Actionable
 *     Strategies grid / Proven Multi-Location Expertise CTA).
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` panel with `gap-[84px]`
 *     between WellsGroup Franchise SEO Services (9 cards 3×3) and
 *     Build a Community of Brand Advocates (6 horizontal rows).
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` Why Choose 4 cards
 *     (2×2) + gradient CTA.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";
import { icons } from "@/lib/icons";

// ============== A1. Harness the Power of Franchise SEO ==============

const harnessChallenges = [
  "Limited Brand Visibility",
  "Poor Lead Generation",
  "Lack of Tools and Skills",
  "Insufficient Data Management",
] as const;

function HarnessPowerBlock() {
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
          <source src="/videos/harness-franchise-seo.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Harness the Power of Franchise SEO and Increase Your Brand Equity
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Is your franchise consistently outranked in search results? With hundreds of thousands of franchises competing worldwide, visibility and consistency are critical."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Franchise businesses face unique challenges:
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {harnessChallenges.map((item) => (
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
            "WellsGroup provides strategic franchise SEO services designed to boost brand recognition, unify your digital presence, and scale your business across multiple locations."
          }
        </p>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Take Advantage of Millions of Marketing Opportunities ==============

const takeAdvantageRisks = [
  "Fragmented brand identity",
  "Inaccurate targeting",
  "Missed lead opportunities",
] as const;

function TakeAdvantageBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Take Advantage of Millions of Marketing Opportunities
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Globally, billions of people search online every day. Franchise SEO ensures your business remains visible across search engines and AI-powered results."
          }
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[24px] w-full">
          <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#333]">
            Without a consistent strategy, franchisees risk:
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {takeAdvantageRisks.map((item) => (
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
              "WellsGroup helps you build a strong positioning strategy, increase traffic, and strengthen customer touchpoints with enterprise-level SEO solutions."
            }
          </p>
        </div>
        <BlackCtaButton>Book a Consultation</BlackCtaButton>
      </div>
    </div>
  );
}

function HarnessAndTakeAdvantageSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <HarnessPowerBlock />
      <TakeAdvantageBlock />
    </section>
  );
}

// ============== B1. Niche Markets intro (2-col) ==============

function NicheMarketsIntroBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 max-w-[672px] gap-[16px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          WellsGroup Franchise SEO Marketing Services for Niche Markets
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8]">
          {"Localize Your Marketing Efforts and Target High-Intent Customers"}
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Franchises are a growing part of the global economy. While food service and restaurants have historically dominated, today franchises span diverse industries including healthcare, entertainment, retail, eCommerce, and professional services."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "WellsGroup helps multi-location businesses capture customers throughout their buying journey with enterprise-level SEO strategies that generate qualified leads and sustainable growth."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Actionable Strategies — 8 cards 4×2 ==============

const actionableStrategies = [
  {
    number: "01",
    title: "Voice Search Optimization",
    body: 'Capture "near me" and conversational queries.',
  },
  {
    number: "02",
    title: "Local Listing Management",
    body: "Ensure accurate NAP data and citations.",
  },
  {
    number: "03",
    title: "Online Reputation Management (ORM)",
    body: "Monitor and enhance brand perception.",
  },
  {
    number: "04",
    title: "Review Response Service",
    body: "Engage customers and build trust.",
  },
  {
    number: "05",
    title: "Custom Web Design & Development",
    body: "Create conversion-focused franchise websites.",
  },
  {
    number: "06",
    title: "Audience & Competition Analysis",
    body: "Identify opportunities and benchmark performance.",
  },
  {
    number: "07",
    title: "Geo-Specific Content Marketing",
    body: "Tailor messaging to local markets.",
  },
  {
    number: "08",
    title: "Mobile Optimization",
    body: "Deliver seamless experiences across devices.",
  },
] as const;

function ActionableStrategiesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-left w-full">
        Actionable Strategies We Implement
      </h2>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 4].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {actionableStrategies.slice(rowStart, rowStart + 4).map((card) => (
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
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
        {
          "We analyze niche markets to design conversion-centered SEO techniques, ensuring your franchise maximizes brand impact and establishes authority in specialized industries."
        }
      </p>
    </div>
  );
}

// ============== B3. Proven Multi-Location Expertise (2-col with CTA) ==============

function ProvenMultiLocationBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white flex-1">
        {"Proven Multi-Location Expertise"}
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "WellsGroup partners with franchises across diverse regions, treating each location as a unique business unit while maintaining brand continuity. Our dedicated SEO strategists ensure consistent execution, while custom tracking systems provide visibility into performance down to the closed sale."
          }
        </p>
        <GradientCtaButton darkSurface>
          Empower My Franchise SEO Strategy
        </GradientCtaButton>
      </div>
    </div>
  );
}

function NicheMarketsAndStrategiesSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center px-[80px] py-[100px] w-full">
      <NicheMarketsIntroBlock />
      <ActionableStrategiesBlock />
      <ProvenMultiLocationBlock />
    </section>
  );
}

// ============== C1. WellsGroup Franchise SEO Services (9 cards 3×3) ==============

const franchiseSeoServices = [
  {
    title: "Keyword Research & Strategy",
    body: "Identify geo-modified search terms and prioritize locations.",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    body: "A/B testing, landing page optimization, and speed improvements.",
  },
  {
    title: "Content Writing",
    body: "Create blogs, scripts, and infographics that guide customers through the funnel.",
  },
  {
    title: "Local SEO",
    body: "Optimize landing pages, citations, and conversions.",
  },
  {
    title: "Link Building",
    body: "Build relevance with locally resonant content.",
  },
  {
    title: "Pay-Per-Click Management",
    body: "Launch targeted ads and track ROI per location.",
  },
  {
    title: "Social Media Marketing",
    body: "Build audiences with organic and paid campaigns.",
  },
  {
    title: "On-Page SEO",
    body: "Improve site speed, crawlability, and user experience.",
  },
  {
    title: "Technical SEO",
    body: "Enhance site architecture, fix redirects, and optimize load speed.",
  },
] as const;

function FranchiseSeoServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup Franchise SEO Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Build Trust and Online Authority on Your Niche Market
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3, 6].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {franchiseSeoServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== C2. Build a Community — 6 horizontal rows ==============

type CommunityRow = {
  number: string;
  title: string;
  titleColor: string;
  iconSrc: string;
  description: string;
};

const communityRows: readonly CommunityRow[] = [
  {
    number: "01",
    title: "Mobile SEO",
    titleColor: "#0a1f44",
    iconSrc: icons.franchiseMobileIcon,
    description:
      'Capture mobile users with responsive design and intuitive navigation. We optimize page content for local search, integrate mobile-friendly popups, enhance voice search readiness, and leverage "near me" queries to convert abandoning visitors into loyal clients.',
  },
  {
    number: "02",
    title: "eCommerce Marketing",
    titleColor: "#0f0f0f",
    iconSrc: icons.franchiseEcommerceIcon,
    description:
      "Dominate your niche market by tapping into high-intent customers. WellsGroup provides eCommerce SEO, Amazon marketing, Shopify SEO, and marketplace integrations to generate more sales and deliver unmatched convenience for your customers.",
  },
  {
    number: "03",
    title: "Review Management",
    titleColor: "#0f0f0f",
    iconSrc: icons.franchiseReviewIcon,
    description:
      "With 88% of consumers trusting online reviews as much as personal recommendations, reputation is everything. WellsGroup's review management software tracks brand conversations and ensures positive visibility across platforms.",
  },
  {
    number: "04",
    title: "Full-Service Digital Marketing",
    titleColor: "#0f0f0f",
    iconSrc: icons.franchiseFullServiceIcon,
    description:
      "From hyperlocal businesses to nationwide franchises, WellsGroup delivers growth through social media management, web design, PPC campaigns, and integrated digital marketing solutions tailored to your goals.",
  },
  {
    number: "05",
    title: "Content Optimization",
    titleColor: "#0f0f0f",
    iconSrc: icons.franchiseContentOptIcon,
    description:
      "Optimized content increases your chances of ranking high by up to 434%. WellsGroup uses geo-specific language, highlights local landmarks, and creates engaging blog posts to boost search relevance and customer discovery.",
  },
  {
    number: "06",
    title: "Landing Page Conversion",
    titleColor: "#0f0f0f",
    iconSrc: icons.franchiseLandingIcon,
    description:
      "Our SEO-optimized, conversion-focused landing pages emphasize your unique selling propositions (USPs) and address the specific needs of your target market, driving qualified traffic and higher conversions.",
  },
];

function CommunityRowItem({ row }: { row: CommunityRow }) {
  return (
    <div className="border-b border-[#a0a7b8] flex gap-[48px] items-center pb-[24px] w-full last:border-b-0 last:pb-0">
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#333] w-[300px] shrink-0">
        {row.number}
      </span>
      <div className="flex flex-1 gap-[24px] items-center min-w-px">
        <div className="border border-[#0f0f0f] flex items-center justify-center rounded-[64px] shrink-0 size-[64px]">
          <img
            alt=""
            aria-hidden="true"
            src={row.iconSrc}
            className="block size-[24px]"
          />
        </div>
        <h3
          className="font-display font-extrabold leading-[28px] text-[20px]"
          style={{ color: row.titleColor }}
        >
          {row.title}
        </h3>
      </div>
      <p className="flex-1 min-w-px font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
        {row.description}
      </p>
    </div>
  );
}

function BuildCommunityBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          Build a Community of Brand Advocates
          <br />
          With Franchise SEO
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Turn Local Searches Into Loyal Customers
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-line">
            {
              "Studies show that 78% of location-based mobile searches result in offline purchases.\nWellsGroup helps your franchise capitalize on this opportunity by connecting with nearby customers through\nlocal SEO strategies that drive engagement and conversions."
            }
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-[24px] w-full">
        {communityRows.map((row) => (
          <CommunityRowItem key={row.number} row={row} />
        ))}
      </div>
      <BlackCtaButton>Book a Consultation</BlackCtaButton>
    </div>
  );
}

function ServicesAndCommunitySection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[84px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <FranchiseSeoServicesBlock />
      <BuildCommunityBlock />
    </section>
  );
}

// ============== D. Why Choose WellsGroup Franchise SEO? ==============

const whyChooseFranchiseSeo = [
  {
    number: "01",
    title: "Tailored Strategies",
    body: "Customized solutions for multi-location businesses.",
  },
  {
    number: "02",
    title: "Data-Driven Insights",
    body: "Advanced analytics and actionable reporting.",
  },
  {
    number: "03",
    title: "Sustainable Growth",
    body: "Long-term visibility and stronger brand loyalty.",
  },
  {
    number: "04",
    title: "Proactive Partnership",
    body: "Transparent communication and dedicated strategists.",
  },
] as const;

function WhyChooseFranchiseSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Franchise SEO?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-line">
            {
              "Your One-Stop Enterprise SEO Company\nLet WellsGroup Help You Take Control of Your Franchise Marketing Today"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 2].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseFranchiseSeo
                .slice(rowStart, rowStart + 2)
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
        <GradientCtaButton darkSurface>
          Partner With WellsGroup
        </GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function FranchiseSeoBody() {
  return (
    <>
      <HarnessAndTakeAdvantageSection />
      <NicheMarketsAndStrategiesSection />
      <ServicesAndCommunitySection />
      <WhyChooseFranchiseSeoSection />
    </>
  );
}
