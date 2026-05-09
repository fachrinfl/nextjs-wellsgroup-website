"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * SEO Audit FAQ — Figma node 737:21655 (FAQ section 737:22892).
 *
 * 8 verbatim Q&As. Figma renders all 8 expanded; production opens just
 * the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "Why Is It Important To Audit SEO Campaigns",
    answer:
      "It’s critical to regularly audit SEO initiatives to identify issues hindering your site’s visibility, uncover optimization opportunities and provide actionable insights to improve your search rankings and user experience.",
  },
  {
    question: "Why Should I Hire An SEO Audit Company Instead Of Using Free Tools",
    answer:
      "While free tools offer basic insights, an SEO audit service company like WellsGroup provides in-depth, expert-led analysis that uncovers deeper technical, content and UX issues. WellsGroup’s SEO auditing service ensures nothing is overlooked and includes recommendations based on real performance data.",
  },
  {
    question:
      "What’s The Difference Between An SEO Technical Audit And A Regular SEO Audit",
    answer:
      "A regular SEO audit online includes both technical and non-technical components, while an SEO technical audit focuses specifically on backend issues, such as crawlability, page speed, indexing and structured data. WellsGroup’s SEO technical audit service addresses these critical elements to boost your site’s search performance.",
  },
  {
    question: "Do You Offer White Label SEO Audit Services For Agencies",
    answer:
      "Yes. WellsGroup provides white label SEO audit solutions for marketing agencies and consultants who want to offer comprehensive website auditing services to their clients. Our service maintains your branding while delivering professional, detailed audit reports that you can present as your own work.",
  },
  {
    question:
      "How Often Should I Get My Website Analyzed By An SEO Audit Services Company",
    answer:
      "We recommend conducting a professional SEO audit every 6-12 months or after major website changes, algorithm updates or significant drops in traffic. Regular local SEO audits help maintain optimal performance and ensure your site stays competitive in search results.",
  },
  {
    question: "What Happens After You Complete The Website Auditing Services",
    answer:
      "Following our SEO audit services company’s assessment, we provide implementation support and strategic guidance. While the SEO audit online identifies issues and opportunities, we also offer ongoing SEO services to execute the recommended optimizations and monitor your website’s performance improvements over time.",
  },
  {
    question: "Can You Audit Large Enterprise Websites",
    answer:
      "Yes. Our professional SEO audit services are fully scalable and designed to accommodate enterprise-level websites with thousands of pages. We perform a deep SEO technical audit that addresses complex site architectures, advanced indexing strategies, internal link structures, server configurations and crawl budget management.",
  },
  {
    question: "Can I Request A One‑Time SEO Technical Audit Service",
    answer:
      "Absolutely. Our SEO audit service company provides both one-time and ongoing auditing solutions, depending on your business needs. A one-time audit is great for identifying baseline issues before launching an SEO campaign.",
  },
];

function FaqRowItem({
  row,
  isOpen,
  onToggle,
}: {
  row: FaqRow;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#a0a7b8] border-solid flex flex-col gap-[12px] items-start pb-[24px] relative shrink-0 w-full">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex gap-[12px] items-start relative shrink-0 w-full text-left cursor-pointer rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f4f1]"
      >
        <p className="flex-[1_0_0] font-display font-extrabold leading-[28px] min-w-px text-[20px] text-[#0f0f0f] whitespace-pre-wrap">
          {row.question}
        </p>
        <ToggleIcon expanded={isOpen} />
      </button>
      {isOpen ? (
        <div className="subservices-enter flex flex-col items-start relative shrink-0 w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
            {row.answer}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function SeoAuditFaq() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set([0]),
  );

  const toggle = (index: number) => {
    setOpenIndices((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="bg-[#f6f4f1] flex flex-col items-center p-[80px] relative shrink-0 w-full">
      <div className="flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-[940px]">
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            Frequently Asked Questions
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
            Find answers to common questions about our services, approach, and
            how we design, build, and operate reliable digital systems tailored
            to your business needs.
          </p>
        </div>

        <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          {rows.map((row, index) => (
            <FaqRowItem
              key={index}
              row={row}
              isOpen={openIndices.has(index)}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
