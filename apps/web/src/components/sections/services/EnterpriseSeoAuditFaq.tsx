"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Enterprise SEO Audit FAQ — Figma node 737:30245 (FAQ section 737:31431).
 *
 * 6 verbatim Q&As. Figma renders all 6 expanded; production opens just
 * the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "How Does An Enterprise SEO Audit Differ From Regular SEO Audits",
    answer:
      "Enterprise audits are designed for large, complex websites with thousands of pages. They go deeper than regular audits, covering technical, content, and competitive factors at scale.",
  },
  {
    question: "What Does WellsGroup’s Enterprise SEO Audit Typically Include",
    answer:
      "Our audits cover on‑page SEO, technical health, local visibility, backlinks, content marketing, UX testing, and competitor analysis — ensuring no critical aspect is overlooked.",
  },
  {
    question: "How Does An Enterprise SEO Audit Benefit Large Companies",
    answer:
      "It uncovers hidden issues, improves rankings, enhances user experience, and identifies new growth opportunities, helping enterprises maintain strong digital visibility.",
  },
  {
    question: "What Should I Expect In An Enterprise SEO Audit Report",
    answer:
      "You’ll receive a detailed, prioritized roadmap with actionable insights, quick wins, and long‑term strategies tailored to your enterprise’s goals.",
  },
  {
    question: "How Often Should Enterprises Get An SEO Audit",
    answer:
      "We recommend quarterly audits or whenever major updates occur, ensuring your enterprise adapts to algorithm changes and remains competitive.",
  },
  {
    question: "Can WellsGroup Help Implement The Recommendations",
    answer:
      "Yes. Beyond auditing, we provide hands‑on support to execute fixes and optimize your enterprise website for sustained growth.",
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

export function EnterpriseSeoAuditFaq() {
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
