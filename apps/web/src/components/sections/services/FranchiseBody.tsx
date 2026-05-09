/**
 * Digital Marketing → Franchise body — every Figma section between the
 * PartnerStrip and the FAQ for `/services/digital-marketing/franchise`
 * (Figma node 660:19589). Bundled into a single file the way other
 * service-page bodies are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` containing TWO sub-blocks
 *     separated by `gap-[100px]`:
 *      A1. Why Franchise Digital Marketing Matters — looping video left,
 *          6 title:description-inline bullets right, black CTA
 *      A2. WellsGroup Franchise Marketing Services — 8 numbered dark
 *          cards in a 2 + 3 + 3 layout with the rightmost card of each
 *          row pinned to `w-[395px]`. Each card's body is a `<ul
 *          list-disc>` with 2-4 bullets. Black CTA at the bottom.
 *  B. Dark rounded card `bg-[#0f0f0f] rounded-[64px]` with the 6 numbered
 *     "Why Choose WellsGroup For Franchise Digital Marketing" cards
 *     (3×2, all `flex-1` — no fixed-width override). Gradient CTA.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why Franchise Digital Marketing Matters ==============

const whyFranchiseBullets = [
  "Enhanced Reach: Creative solutions for visibility in each location.",
  "Customer Satisfaction: Two-way engagement via social, email, & ads.",
  "Cost-Effective: Targeted campaigns that reduce wasted spend.",
  "Location-Based: Geolocation targeting for personalized local impact.",
  "Flexibility: Adaptive strategies that evolve with trends.",
  "Robust Analytics: Advanced dashboards to measure performance across all branches.",
] as const;

function WhyFranchiseMattersBlock() {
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
          <source src="/videos/why-franchise.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why Franchise Digital Marketing Matters
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Promoting a single location is one challenge. Scaling consistent
          marketing across dozens of franchises requires a system. WellsGroup
          builds frameworks that harmonize brand identity while tailoring
          campaigns to local markets.
        </p>
        <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
          With WellsGroup, you gain:
        </p>
        {/* Single semibold line per Figma — title and description join
            with a colon, uniform weight (matches the Strategy Development
            "Why You Need Strategy First" pattern, not the title-then-
            description-stacked pattern from Strategy Framework). */}
        <ul className="flex flex-col gap-[12px] w-full">
          {whyFranchiseBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center w-full">
              <div className="block shrink-0">
                <GradientCheckIcon />
              </div>
              <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </p>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. WellsGroup Franchise Marketing Services (8 cards) ==============

type ServiceCard = {
  number: string;
  title: string;
  bullets: readonly string[];
};

const franchiseServices: readonly ServiceCard[] = [
  {
    number: "01",
    title: "Franchise SEO",
    bullets: [
      "Keyword research, on-page and off-page optimization.",
      "Hyper-Local SEO → Location-specific content and Google Business Profile optimization.",
      "Technical SEO → Fix load times, broken links, and structured data.",
      "Link Building → Guest posts, directories, and influencer outreach.",
    ],
  },
  {
    number: "02",
    title: "Franchise Web Design & Development",
    bullets: [
      "Custom Website Design → ADA-compliant WordPress tailored to brand identity.",
      "eCommerce Web Design → Seamless shopping experiences optimized for conversions.",
      "Web Hosting → Secure, high-speed hosting with 24/7 support.",
    ],
  },
  {
    number: "03",
    title: "Franchise Social Media Marketing",
    bullets: [
      "Account management, content creation, and targeted ads.",
      "Metrics tracking to build loyalty and drive traffic.",
    ],
  },
  {
    number: "04",
    title: "Franchise Paid Media",
    bullets: [
      "PPC Management → Custom campaigns with A/B testing and bid optimization.",
      "Display Marketing → Banner ads, interactive promotions, and video ads.",
    ],
  },
  {
    number: "05",
    title: "Franchise Content Marketing",
    bullets: [
      "Research-driven articles, blogs, and resources.",
      "Video Production → Promotional and educational videos to boost awareness.",
    ],
  },
  {
    number: "06",
    title: "Franchise eCommerce Marketing",
    bullets: [
      "Organic + paid strategies to increase online sales.",
      "Amazon Marketing Services → Optimized listings, sponsored ads, and storefront design.",
    ],
  },
  {
    number: "07",
    title: "Franchise Site Location & Subdomain Management",
    bullets: [
      "City page creation for hyper-local visibility.",
      "Subdomain testing for paid media flexibility.",
    ],
  },
  {
    number: "08",
    title: "Franchise Analytics & Performance Measurement",
    bullets: [
      "Track KPIs, conversions, and engagement.",
      "Call Tracking → Monitor call quality and lead sources.",
    ],
  },
];

function ServiceCardComponent({
  card,
  fixedWidth = false,
}: {
  card: ServiceCard;
  fixedWidth?: boolean;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${
        fixedWidth ? "shrink-0 w-[395px]" : "flex-1"
      }`}
    >
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
        {card.number}
      </span>
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {card.title}
      </h3>
      <ul className="list-disc ms-[21px] flex flex-col gap-[6px]">
        {card.bullets.map((bullet) => (
          <li
            key={bullet}
            className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]"
          >
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}

function FranchiseServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup Franchise Marketing Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          We unify customer journeys across every franchise location with
          modular, scalable systems.
        </p>
      </div>
      {/* Figma layout: row 1 = 2 cards (01 flex-1 + 02 w-[395px]);
          rows 2 + 3 = 3 cards each (the rightmost card of each row is
          pinned to 395px, so the visual rhythm stays consistent across
          rows of different counts). */}
      <div className="flex flex-col gap-[48px] w-full">
        <div className="flex gap-[48px] items-stretch w-full">
          <ServiceCardComponent card={franchiseServices[0]} />
          <ServiceCardComponent card={franchiseServices[1]} fixedWidth />
        </div>
        <div className="flex gap-[48px] items-stretch w-full">
          <ServiceCardComponent card={franchiseServices[2]} />
          <ServiceCardComponent card={franchiseServices[3]} />
          <ServiceCardComponent card={franchiseServices[4]} fixedWidth />
        </div>
        <div className="flex gap-[48px] items-stretch w-full">
          <ServiceCardComponent card={franchiseServices[5]} />
          <ServiceCardComponent card={franchiseServices[6]} />
          <ServiceCardComponent card={franchiseServices[7]} fixedWidth />
        </div>
      </div>
      <BlackCtaButton>Book a Consultation</BlackCtaButton>
    </div>
  );
}

function WhyAndServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhyFranchiseMattersBlock />
      <FranchiseServicesBlock />
    </section>
  );
}

// ============== B. Why Choose WellsGroup For Franchise Digital Marketing ==============

const franchiseWhyChoose = [
  {
    number: "01",
    title: "Multidisciplinary Team",
    body:
      "Our integrated approach combines SEO, PPC, social media, and content marketing, ensuring every channel works together to amplify your brand.",
  },
  {
    number: "02",
    title: "Data-Driven Marketing",
    body:
      "Every decision is backed by analytics, giving you clarity on performance and confidence in measurable ROI.",
  },
  {
    number: "03",
    title: "Omnichannel Personalization",
    body:
      "We design seamless customer journeys across touchpoints, creating consistent experiences that build loyalty.",
  },
  {
    number: "04",
    title: "Campaign Monitoring",
    body:
      "Real-time tracking and adjustments keep your campaigns optimized, so you never miss growth opportunities.",
  },
  {
    number: "05",
    title: "Industry Experience",
    body:
      "With expertise in multi-location growth, we understand the challenges of maintaining brand consistency while scaling.",
  },
  {
    number: "06",
    title: "Free Proposal",
    body:
      "Get a comprehensive audit and tailored solutions at no cost, so you can see the value before you invest.",
  },
] as const;

function WhyChooseFranchiseSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For Franchise Digital Marketing
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {"Scaling a franchise requires more than isolated campaigns — it demands a system that unifies brand identity while adapting to local markets. WellsGroup builds that system for you."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {franchiseWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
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
        <GradientCtaButton>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function FranchiseBody() {
  return (
    <>
      <WhyAndServicesSection />
      <WhyChooseFranchiseSection />
    </>
  );
}
