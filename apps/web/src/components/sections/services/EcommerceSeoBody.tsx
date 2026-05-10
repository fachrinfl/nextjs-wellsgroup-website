/* eslint-disable @next/next/no-img-element */
/**
 * eCommerce SEO body — Figma node 877:35305.
 *
 * Layout: 4 outer panels packing 5 sub-sections:
 *  A. Light rounded panel A (gap-100):
 *     A1. WellsGroup eCommerce SEO Solutions That Drive Real Revenue
 *         (image left + 4-paragraph body + black CTA
 *         "Talk To An SEO Consultant")
 *     A2. Attract New Customers Through eCommerce SEO
 *         (heading-only-left + single-paragraph body-right, NO CTA)
 *  B. Dark FULL-WIDTH non-rounded band (single sub-block):
 *     B1. Custom eCommerce SEO (centered + 2-paragraph body +
 *         gradient CTA "Let's Build My SEO Strategy")
 *  C. Light rounded panel B:
 *     C1. WellsGroup eCommerce SEO Services (10 unnumbered cards in
 *         3+3+4 row layout + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Your One‑Stop eCommerce SEO Company
 *     (6 numbered cards 3×2 + gradient CTA "Partner With WellsGroup").
 *     H2 is single-line; preserves U+2011 in `One‑Stop` and `Data‑Driven`.
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Drive Real Revenue ==============

function DriveRealRevenueBlock() {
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
          <source src="/videos/ecommerce-seo-real-revenue.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          WellsGroup eCommerce SEO Solutions That Drive Real Revenue
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "The line between traditional and digital commerce is disappearing. Research shows that 63% of shopping journeys begin online, meaning your customers’ digital experience determines whether they choose your brand — whether they buy online or in‑store."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With more people relying on digital platforms to meet their needs, your business must stand out. WellsGroup helps you reach global markets, attract high‑intent buyers, and generate measurable revenue through tailored eCommerce SEO strategies."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "By increasing visibility on the platforms your audience uses most, we ensure your products are always discoverable, driving long‑term growth and stronger conversions for your online store."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Partner with WellsGroup today and let us take your eCommerce presence to the next level."
            }
          </p>
        </div>
        <BlackCtaButton>Talk To An SEO Consultant</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Attract New Customers ==============

function AttractNewCustomersBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
        Attract New Customers Through eCommerce SEO
      </h2>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Consumer needs are evolving rapidly. With over 1.8 billion people worldwide purchasing goods online, convenience has become the new standard. WellsGroup’s eCommerce SEO services ensure your brand remains competitive by positioning your products where customers are actively searching."
          }
        </p>
      </div>
    </div>
  );
}

function EcommerceSeoLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <DriveRealRevenueBlock />
      <AttractNewCustomersBlock />
    </section>
  );
}

// ============== B. Custom eCommerce SEO ==============

function CustomEcommerceSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full px-[100px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Custom eCommerce SEO
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Boost your brand visibility and deliver seamless customer experiences with WellsGroup’s 360‑degree SEO strategies. Experts predict that by 2040, 95% of all purchases will be made via eCommerce platforms. To stay ahead, your business needs a holistic approach that aligns with user behavior, search engine algorithms, and your unique goals."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Our optimization strategies improve search rankings, enhance user experience, and convert more visitors into loyal customers."
            }
          </p>
        </div>
        <GradientCtaButton darkSurface>{"Let’s Build My SEO Strategy"}</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. SEO Services — 10 cards (3+3+4) ==============

const seoServicesRows: ReadonlyArray<
  ReadonlyArray<{ title: string; body: string }>
> = [
  [
    {
      title: "Keyword Research & Optimization ",
      body: "Identify high‑value keywords to attract qualified leads.",
    },
    {
      title: "Local SEO ",
      body: "Optimize Google Business Profile, citations, and local visibility.",
    },
    {
      title: "Technical SEO",
      body: "Improve site speed, mobile responsiveness, and schema markup.",
    },
  ],
  [
    {
      title: "eCommerce PPC",
      body: "Drive immediate traffic with targeted paid campaigns.",
    },
    {
      title: "Walmart Marketplace Integration",
      body: "Optimize listings and expand reach on Walmart Marketplace.",
    },
    {
      title: "eCommerce Web Design",
      body: "Transparent insights into campaign performance.",
    },
  ],
  [
    {
      title: "Email Marketing Automation",
      body: "Personalize campaigns to increase repeat purchases.",
    },
    {
      title: "Content Writing ",
      body: "Create product pages, blogs, and guest posts that convert.",
    },
    {
      title: "Amazon Marketing Services ",
      body: "Optimize product pages and manage PPC campaigns.",
    },
    {
      title: "Conversion Rate Optimization",
      body: "Analyze KPIs, run A/B testing, and boost conversions.",
    },
  ],
];

function EcommerceSeoServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup eCommerce SEO Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Turn traffic into profits with our comprehensive SEO solutions:
          </p>
        </div>
        <div className="flex flex-col gap-[48px] w-full">
          {seoServicesRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {row.map((card) => (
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
            </div>
          ))}
        </div>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. One-Stop eCommerce SEO Company ==============

const oneStopCards = [
  {
    number: "01",
    title: "Dedicated SEO Experts",
    body: "A team focused on maximizing your search performance.",
  },
  {
    number: "02",
    title: "Regular Analytics Reports ",
    body: "Transparent insights into campaign progress and ROI.",
  },
  {
    number: "03",
    title: "100% Campaign Focus ",
    body: "Every initiative aligned with your business goals.",
  },
  {
    number: "04",
    title: "Integrated Digital Marketing Solutions ",
    body: "SEO combined with PPC, content, and social strategies.",
  },
  {
    number: "05",
    title: "Responsive Site Design ",
    body: "Optimized user experience across all devices.",
  },
  {
    number: "06",
    title: "Data‑Driven Processes ",
    body: "Decisions backed by analytics and measurable outcomes.",
  },
] as const;

function OneStopSeoCompanySection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
            {"Your One‑Stop eCommerce SEO Company"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "Provide your customers with the convenience of 24/7 online shopping and stay ahead of the competition with WellsGroup’s custom eCommerce SEO services. Our strategies are designed to optimize visibility, strengthen trust, and convert more prospects into loyal customers."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {oneStopCards.slice(rowStart, rowStart + 3).map((card) => (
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

export function EcommerceSeoBody() {
  return (
    <>
      <EcommerceSeoLightBlockA />
      <CustomEcommerceSeoSection />
      <EcommerceSeoServicesSection />
      <OneStopSeoCompanySection />
    </>
  );
}
