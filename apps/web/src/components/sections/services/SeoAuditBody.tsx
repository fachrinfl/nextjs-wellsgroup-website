/**
 * SEO Audit body — Figma node 737:21655.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` — Tired of Dealing With
 *     Website Issues? Two-col: looping video left, intro + 6 bullets in
 *     a 2-col grid + closing + black CTA right.
 *  B. Dark `bg-[#0f0f0f] py-[100px]` (NO rounded corners) with
 *     `gap-[100px]` between two stacked sub-blocks:
 *      B1. Why Your Business Needs Professional SEO Audit Services —
 *          6 numbered cards (3×2) with left-aligned heading. NO CTA.
 *      B2. Website Audit Services That Deliver Profitable Results —
 *          left-heading (H2 + 20px sub-line) / right-content split with
 *          3 single-line tertiary bullets + gradient CTA.
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup Website SEO
 *     Audit Services: 6 unnumbered cards (2×3, centered heading) +
 *     black CTA.
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` Why Choose 6 numbered
 *     cards (3×2, centered heading) + gradient CTA.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A. Tired of Dealing With Website Issues? ==============

const auditIssuesCol1 = [
  "Low Search Rankings",
  "Declining Organic Traffic",
  "Duplicate Content Problems",
] as const;

const auditIssuesCol2 = [
  "Slow Page Load Times",
  "High Bounce Rates",
  "Weak Backlink Profile",
] as const;

function BulletItem({ label }: { label: string }) {
  return (
    <li className="flex gap-[16px] items-start w-full">
      <div className="block shrink-0 pt-[3px]">
        <GradientCheckIcon />
      </div>
      <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
        {label}
      </p>
    </li>
  );
}

function TiredOfWebsiteIssuesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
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
            <source src="/videos/seo-audit-issues.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
          <div className="flex flex-col gap-[24px] w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
              Tired of Dealing With Website Issues?
            </h2>
            <div className="flex flex-col gap-[16px] w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
                {
                  "We understand how frustrating it is to invest resources into your website only to see poor results and no clear path forward."
                }
              </p>
              <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#333]">
                Common issues include:
              </p>
            </div>
            <div className="flex gap-[24px] w-full">
              <ul className="flex flex-col flex-1 gap-[12px]">
                {auditIssuesCol1.map((item) => (
                  <BulletItem key={item} label={item} />
                ))}
              </ul>
              <ul className="flex flex-col flex-1 gap-[12px]">
                {auditIssuesCol2.map((item) => (
                  <BulletItem key={item} label={item} />
                ))}
              </ul>
            </div>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Don’t let site issues hinder your growth. WellsGroup helps you maintain a healthy, high‑performing site with periodic SEO audits and actionable improvement plans."
              }
            </p>
          </div>
          <BlackCtaButton>Evaluate My Site Performance</BlackCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== B1. Why Your Business Needs Professional SEO Audit Services ==============

const whyNeedAuditCards = [
  {
    number: "01",
    title: "Optimized Online Visibility",
    body: "Regular audits uncover on‑page and off‑page factors impacting local and global search rankings, helping you regain lost positions and improve overall visibility.",
  },
  {
    number: "02",
    title: "Enhanced User Experience",
    body: "By identifying UX issues that frustrate visitors, WellsGroup audits provide optimization insights that improve usability, satisfaction, and conversions.",
  },
  {
    number: "03",
    title: "Adaptation To Algorithm Changes",
    body: "Search engines frequently update their algorithms. Our audits ensure your site remains compliant and continues to rank high.",
  },
  {
    number: "04",
    title: "Improved Content Relevance",
    body: "We reveal content gaps, keyword misalignments, and intent failures so your site can better target relevant topics and audiences.",
  },
  {
    number: "05",
    title: "Mitigate Penalties And Risks",
    body: "Violations of search engine guidelines can harm rankings. WellsGroup audits identify risks early and provide solutions to keep your site compliant.",
  },
  {
    number: "06",
    title: "Ensure Long‑Term Success",
    body: "Our technical audits deliver actionable insights based on analytics and performance metrics, enabling informed decisions for sustainable growth.",
  },
] as const;

function WhyNeedAuditBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white w-full">
          Why Your Business Needs Professional SEO Audit Services
        </h2>
        <div className="flex flex-col gap-[16px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Keep Your Website Up&#8209;to&#8209;Date and Relevant
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Search engines and user behavior evolve rapidly. Without regular audits, your site risks becoming outdated and irrelevant. WellsGroup SEO audits provide:"
            }
          </p>
        </div>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[32px] items-stretch justify-center w-full"
          >
            {whyNeedAuditCards.slice(rowStart, rowStart + 3).map((card) => (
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
    </div>
  );
}

// ============== B2. Website Audit Services That Deliver Profitable Results ==============

const profitableResultsBullets = [
  "Inbound Lead Growth",
  "Higher Conversion Rates",
  "Organic Traffic Increases",
] as const;

function ProfitableResultsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          Website Audit Services That Deliver Profitable Results
        </h2>
        <p className="font-display font-extrabold leading-[28px] text-[20px] text-[#a0a7b8]">
          Become Our Next Success Story
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "WellsGroup is a trusted SEO audit partner delivering results beyond surface‑level analysis. Our audits have helped businesses achieve:"
            }
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {profitableResultsBullets.map((item) => (
              <li key={item} className="flex gap-[16px] items-start w-full">
                <div className="block shrink-0 pt-[3px]">
                  <GradientCheckIcon />
                </div>
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <GradientCtaButton darkSurface>Book a Consultation</GradientCtaButton>
      </div>
    </div>
  );
}

function WhyNeedAndProfitableSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center px-[80px] py-[100px] w-full">
      <WhyNeedAuditBlock />
      <ProfitableResultsBlock />
    </section>
  );
}

// ============== C. WellsGroup Website SEO Audit Services (6 cards 2×3) ==============

const auditServices = [
  {
    title: "On‑Page SEO Audit",
    body: "Titles, meta tags, headers, site speed, structured data, internal linking.",
  },
  {
    title: "Off‑Page SEO Audit",
    body: "Link building opportunities, social signals, directories, anchor text variety.",
  },
  {
    title: "Technical SEO Audit",
    body: "Crawlability, mobile responsiveness, indexability, site speed.",
  },
  {
    title: "Domain Authority & Backlinks Audit",
    body: "Competitor benchmarking, inbound link quality, citation flow.",
  },
  {
    title: "Content Marketing Audit",
    body: "Identify gaps, low‑performing pages, alignment with user intent.",
  },
  {
    title: "User Experience Testing",
    body: "Navigation, forms, CTAs, usability, conversion opportunities.",
  },
] as const;

function AuditServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Website SEO Audit Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Identify Pitfalls and Map Your Path to the Top
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {auditServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup For Your Website Audit Services? ==============

const whyChooseAudit = [
  {
    number: "01",
    title: "Detailed Site Audit",
    body: "Best‑in‑class tools and methodology.",
  },
  {
    number: "02",
    title: "Actionable Recommendations",
    body: "Prioritized fixes for maximum ROI.",
  },
  {
    number: "03",
    title: "Dedicated Project Manager",
    body: "Streamlined communication and personalized service.",
  },
  {
    number: "04",
    title: "Results‑Driven Approach",
    body: "Tactical plans targeting measurable wins.",
  },
  {
    number: "05",
    title: "In‑House SEO Experts",
    body: "Experienced professionals aligned with latest trends.",
  },
  {
    number: "06",
    title: "Proven Results",
    body: "Thousands of successful projects delivered.",
  },
] as const;

function WhyChooseAuditSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For Your Website Audit Services?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            End&#8209;to&#8209;End Solutions From Analysis To Execution
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseAudit.slice(rowStart, rowStart + 3).map((card) => (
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

export function SeoAuditBody() {
  return (
    <>
      <TiredOfWebsiteIssuesSection />
      <WhyNeedAndProfitableSection />
      <AuditServicesSection />
      <WhyChooseAuditSection />
    </>
  );
}
