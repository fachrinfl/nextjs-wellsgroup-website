"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Franchise SEO Audit FAQ — Figma node 737:26073 (FAQ section 737:27229).
 *
 * 5 verbatim Q&As. Figma renders all 5 expanded; production opens just
 * the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "Why Is A Franchise SEO Audit Important For Multi‑Location Businesses",
    answer:
      "A franchise SEO audit ensures each location maintains visibility, consistency, and competitiveness in local search results, driving targeted traffic and growth.",
  },
  {
    question: "How Does WellsGroup Ensure Consistency Across Franchise Locations",
    answer:
      "We align branding, listings, and content strategies across all outlets, creating a unified digital presence that strengthens brand credibility.",
  },
  {
    question: "Can WellsGroup Help My Franchise Dominate Local Markets",
    answer:
      "Yes. Our audits provide location‑specific recommendations that help each franchise rank higher in its service area and outperform local competitors.",
  },
  {
    question: "What Happens After A Franchise SEO Audit Is Completed",
    answer:
      "You receive a detailed report with actionable insights and prioritized fixes, followed by a tailored strategy to implement improvements across locations.",
  },
  {
    question: "Does WellsGroup Offer Customized SEO Strategies For Franchises",
    answer:
      "Absolutely. We deliver a strategic roadmap with recommendations for both corporate and local accounts, ensuring optimization efforts align with your franchise’s goals.",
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

export function FranchiseSeoAuditFaq() {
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
