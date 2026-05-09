/**
 * Franchise SEO Audit body — Figma node 737:26073.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` — Comprehensive
 *     Franchise SEO Audit Solutions Tailored To Your Goals: looping
 *     video left, intro + bold lead-in + 4 single-line bullets + black
 *     CTA right.
 *  B. Dark `bg-[#0f0f0f] py-[100px]` (NO rounded corners) — Why Your
 *     Business Needs Professional Franchise SEO Audit: 6 numbered
 *     cards (3×2) with left-aligned heading + 2-line sub + gradient
 *     CTA.
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup Franchise SEO
 *     Audit Services: 9 unnumbered cards (3×3, centered heading) +
 *     black CTA.
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` — Why Choose 6
 *     numbered cards (3×2, centered heading + sub) + gradient CTA.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A. Comprehensive Franchise SEO Audit Solutions ==============

const auditSolutionsBullets = [
  "Evaluate multi‑location online presence",
  "Identify strengths, weaknesses, and opportunities",
  "Enhance visibility of each franchise in local search results",
  "Drive targeted traffic and improve overall performance",
] as const;

function ComprehensiveAuditSolutionsSection() {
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
            <source
              src="/videos/franchise-seo-audit-solutions.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Comprehensive Franchise SEO Audit Solutions Tailored To Your Goals
          </h2>
          <div className="flex flex-col gap-[16px] w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Experiencing a decline in performance? Franchise SEO audits are not a one‑time project — they’re a commitment to your franchise’s ongoing success."
              }
            </p>
            <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#333]">
              {
                "WellsGroup delivers comprehensive franchise SEO audit solutions designed to:"
              }
            </p>
          </div>
          <ul className="flex flex-col gap-[12px] w-full">
            {auditSolutionsBullets.map((item) => (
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
          <BlackCtaButton>Be Found Online</BlackCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== B. Why Your Business Needs Professional Franchise SEO Audit ==============

const whyNeedFranchiseAuditCards = [
  {
    number: "01",
    title: "Consistency Across Locations",
    body: "Unified branding and accurate listings.",
  },
  {
    number: "02",
    title: "Local Market Dominance",
    body: "Location‑specific recommendations to rank higher locally.",
  },
  {
    number: "03",
    title: "Targeted Audience Engagement",
    body: "Tailored strategies based on demographic insights.",
  },
  {
    number: "04",
    title: "Enhanced User Experience",
    body: "Fixing site issues to improve satisfaction and conversions.",
  },
  {
    number: "05",
    title: "Data‑Driven Decision Making",
    body: "Actionable insights from key metrics and user behavior.",
  },
  {
    number: "06",
    title: "Competitive Advantage",
    body: "Stay ahead of trends, adapt to algorithms, and surpass competitors.",
  },
] as const;

function WhyNeedFranchiseAuditSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white w-full">
            Why Your Business Needs Professional Franchise SEO Audit
          </h2>
          <div className="flex flex-col gap-[16px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              Drive More Leads And Traffic To Your Locations
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {
                "With thousands of franchises competing daily, WellsGroup audits provide the insights needed to execute smarter digital strategies. Our audits ensure:"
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
              {whyNeedFranchiseAuditCards
                .slice(rowStart, rowStart + 3)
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
        <GradientCtaButton darkSurface>Drive Growth And Visibility</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. WellsGroup Franchise SEO Audit Services (9 cards 3×3) ==============

const franchiseAuditServices = [
  {
    title: "Franchise SEO Audit Consultation",
    body: "In‑depth consultation to align goals and challenges.",
  },
  {
    title: "On‑Page SEO Audit",
    body: "Optimize keywords, content, and internal linking.",
  },
  {
    title: "Technical SEO Audit",
    body: "Improve site speed, mobile responsiveness, crawlability, and indexing.",
  },
  {
    title: "Local Franchise SEO Audit",
    body: "Optimize Google Business Profile, reviews, citations, and local content.",
  },
  {
    title: "Domain Authority & Backlinks Audit",
    body: "Strengthen link profile and domain authority.",
  },
  {
    title: "Content Marketing Audit",
    body: "Identify gaps and align content with SEO goals.",
  },
  {
    title: "User Experience Testing",
    body: "Evaluate usability, navigation, and conversion pathways.",
  },
  {
    title: "Competitor Analysis",
    body: "Benchmark against competitors to uncover opportunities.",
  },
  {
    title: "Customized SEO Strategy",
    body: "Strategic roadmap with prioritized recommendations.",
  },
] as const;

function FranchiseAuditServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Franchise SEO Audit Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Unlock Your Brand’s Full SEO Potential
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {franchiseAuditServices
                .slice(rowStart, rowStart + 3)
                .map((card) => (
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

// ============== D. Why Choose WellsGroup For Your Franchise SEO Audit Services? ==============

const whyChooseFranchiseAudit = [
  {
    number: "01",
    title: "Complete Digital Marketing Solutions",
    body: "Full support beyond audits — SEO, paid search, web design, social media, and more.",
  },
  {
    number: "02",
    title: "Detailed Audit Report",
    body: "Clear, actionable insights with prioritized recommendations for long‑term success.",
  },
  {
    number: "03",
    title: "SEO Audit Experts",
    body: "Specialists who understand franchise models and boost local visibility.",
  },
  {
    number: "04",
    title: "Transparent Partnership",
    body: "Open communication and commitment to sustainable growth.",
  },
  {
    number: "05",
    title: "Industry Experience",
    body: "Proven strategies across diverse sectors, tailored to your niche.",
  },
  {
    number: "06",
    title: "Ethical SEO Practices",
    body: "Compliance with search engine standards for safe, lasting results.",
  },
] as const;

function WhyChooseFranchiseAuditSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For Your Franchise SEO Audit Services?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-line">
            {"Gain Consistent Exponential Growth\nGain consistent exponential growth with WellsGroup’s tailored franchise SEO audit solutions, delivering actionable insights, transparent partnership, and proven strategies for long‑term success."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseFranchiseAudit
                .slice(rowStart, rowStart + 3)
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
        <GradientCtaButton darkSurface>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function FranchiseSeoAuditBody() {
  return (
    <>
      <ComprehensiveAuditSolutionsSection />
      <WhyNeedFranchiseAuditSection />
      <FranchiseAuditServicesSection />
      <WhyChooseFranchiseAuditSection />
    </>
  );
}
