"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * eCommerce Website Design FAQ — Figma node 898:35592 (FAQ section
 * 898:36756). 4 verbatim Q&As. Figma renders all 4 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 4 questions end with `?`.
 *  - Q1 + Q2 questions end with TWO trailing spaces (rendered with
 *    `whitespace-pre-wrap`). Q3 + Q4 have no trailing whitespace.
 *  - U+2011 in A1 (`conversion‑focused`) and A3 (`data‑driven`).
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Makes WellsGroup Different From Other eCommerce Web Design Agencies  ",
    answer:
      "WellsGroup delivers custom, conversion‑focused designs that go beyond templates, combining UX strategy, branding, and technical expertise to maximize growth.",
  },
  {
    question:
      "Can WellsGroup Help Redesign Or Migrate My Existing eCommerce Website  ",
    answer:
      "Yes. Our team ensures a smooth redesign and migration with zero downtime, optimizing every page for performance and conversions.",
  },
  {
    question: "How Does WellsGroup Improve Conversion Rates On My Online Store",
    answer:
      "We use data‑driven CRO strategies, including A/B testing, behavior analysis, and optimized CTAs, to turn visitors into paying customers.",
  },
  {
    question: "Does WellsGroup Provide Ongoing Support After Launch",
    answer:
      "Absolutely. We offer continuous support and maintenance to keep your store secure, updated, and performing at its best.",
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

export function EcommerceWebDesignFaq() {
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
    <section className="bg-[#f6f4f1] flex flex-col items-center p-[80px] relative shrink-0 rounded-[64px] w-full">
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
