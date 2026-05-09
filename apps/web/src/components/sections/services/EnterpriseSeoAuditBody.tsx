/**
 * Enterprise SEO Audit body — Figma node 737:30245.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` — Outperform Competitors
 *     With An Enterprise SEO Audit: looping video left, two prose
 *     paragraphs (NO bullets) + black CTA right.
 *  B. Dark `bg-[#0f0f0f] py-[100px]` (NO rounded corners) — Why Your
 *     Business Needs Professional Enterprise SEO Audit: 6 numbered
 *     cards (3×2) with centered heading + 3-line sub + gradient CTA.
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup Enterprise SEO
 *     Audit Services: 9 unnumbered cards (3×3, centered heading) +
 *     black CTA.
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` — Why Choose 6
 *     numbered cards (3×2, centered heading + sub) + gradient CTA.
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A. Outperform Competitors With An Enterprise SEO Audit ==============

function OutperformCompetitorsSection() {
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
              src="/videos/enterprise-seo-audit-outperform.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Outperform Competitors With An Enterprise SEO Audit
          </h2>
          <div className="flex flex-col gap-[16px] w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Missed growth opportunities and unresolved technical issues can sabotage your search performance."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "With a vast range of products, services, and content, enterprise websites risk losing visibility without ongoing, comprehensive SEO audits. WellsGroup helps protect your search visibility and gives you a competitive edge with professional enterprise SEO audit solutions."
              }
            </p>
          </div>
          <BlackCtaButton>Unlock My Digital Potential</BlackCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== B. Why Your Business Needs Professional Enterprise SEO Audit ==============

const whyNeedEnterpriseAuditCards = [
  {
    number: "01",
    title: "Identify And Fix Technical Issues Early",
    body: "Detect and resolve critical technical problems before they harm rankings, ensuring smooth performance and user experience.",
  },
  {
    number: "02",
    title: "Optimize For Maximum Visibility",
    body: "Comprehensive audits covering content, backlinks, UX, and technical factors to maximize search visibility across thousands of pages.",
  },
  {
    number: "03",
    title: "Gain Strategic Competitive Advantage",
    body: "Analyze competitor strategies, uncover gaps, and leverage insights to stay ahead in highly competitive markets.",
  },
  {
    number: "04",
    title: "Align SEO With Broader Business Goals",
    body: "Integrate SEO with PPC, social, and digital marketing efforts to ensure alignment with enterprise‑level objectives.",
  },
  {
    number: "05",
    title: "Prioritize The Most Impactful Fixes",
    body: "Focus resources on optimizations that deliver the greatest impact, balancing quick wins with long‑term improvements.",
  },
  {
    number: "06",
    title: "Uncover New Growth Opportunities",
    body: "Identify untapped markets, high‑value keywords, and emerging trends to position your enterprise for sustained growth.",
  },
] as const;

function WhyNeedEnterpriseAuditSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Your Business Needs Professional Enterprise SEO Audit
          </h2>
          <div className="flex flex-col gap-[16px] items-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Turn Data Into Business Opportunities
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-line">
              {"Enterprise websites are complex, with thousands of pages requiring visibility.\nWellsGroup’s enterprise SEO audits provide the expertise and resources needed to navigate this complexity."}
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              With our audits, you can:
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[32px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[32px] items-stretch justify-center w-full"
            >
              {whyNeedEnterpriseAuditCards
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
        <GradientCtaButton darkSurface>Get Expert Guidance</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. WellsGroup Enterprise SEO Audit Services (9 cards 3×3) ==============

const enterpriseAuditServices = [
  {
    title: "Enterprise SEO Audit Consultation",
    body: "Personalized consultation to align goals and challenges.",
  },
  {
    title: "On‑Page SEO Audit",
    body: "Optimize titles, meta descriptions, headers, and content structure.",
  },
  {
    title: "Technical SEO Audit",
    body: "Address crawlability, indexability, site speed, and mobile responsiveness.",
  },
  {
    title: "Local SEO Audit",
    body: "Optimize Google Business Profile, listings, and citations for local visibility.",
  },
  {
    title: "Domain Authority & Backlinks Audit",
    body: "Strengthen link profile and eliminate toxic links.",
  },
  {
    title: "Content Marketing Audit",
    body: "Identify content gaps and align with user intent.",
  },
  {
    title: "User Experience Testing",
    body: "Evaluate navigation, layout, and usability.",
  },
  {
    title: "Competitor Analysis",
    body: "Benchmark against competitors to uncover opportunities.",
  },
  {
    title: "Customized SEO Strategy",
    body: "Strategic roadmap for ongoing optimization.",
  },
] as const;

function EnterpriseAuditServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Enterprise SEO Audit Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Ensuring No Critical Aspects Are Overlooked
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {enterpriseAuditServices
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

// ============== D. Why Choose WellsGroup For Your Enterprise SEO Audit Services? ==============

const whyChooseEnterpriseAudit = [
  {
    number: "01",
    title: "Advanced Technology Integration",
    body: "Actionable insights and precise optimizations.",
  },
  {
    number: "02",
    title: "Scalability And Customization",
    body: "Flexible solutions tailored to enterprise complexity.",
  },
  {
    number: "03",
    title: "Technical SEO Mastery",
    body: "Expertise in crawlability, indexability, speed, and mobile.",
  },
  {
    number: "04",
    title: "Algorithmic Agility",
    body: "Proactive strategies aligned with search engine updates.",
  },
  {
    number: "05",
    title: "Content Excellence",
    body: "Optimization and creation strategies that resonate with audiences.",
  },
  {
    number: "06",
    title: "Clear Communication And Collaboration",
    body: "Transparent process and partnership for shared success.",
  },
] as const;

function WhyChooseEnterpriseAuditSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For Your Enterprise SEO Audit Services?
          </h2>
          <div className="flex flex-col gap-[16px] items-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Your Long‑Term Partner In Ongoing Digital Success
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Partnering with WellsGroup means access to:
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseEnterpriseAudit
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

export function EnterpriseSeoAuditBody() {
  return (
    <>
      <OutperformCompetitorsSection />
      <WhyNeedEnterpriseAuditSection />
      <EnterpriseAuditServicesSection />
      <WhyChooseEnterpriseAuditSection />
    </>
  );
}
