"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * AI & Search Visibility FAQ — Figma node 898:43613 (FAQ section
 * 898:44904). 4 verbatim Q&As. Figma renders all 4 expanded;
 * production opens just the first row to keep the section digestible.
 *
 * Note: Figma source has all 4 questions missing trailing `?` marks.
 * Rendered verbatim per Figma authoring; flagged in spec for copy
 * team to add.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is AI & Search Visibility And Why Does It Matter",
    answer:
      "AI search visibility ensures your brand appears in AI‑powered results across platforms like Google SGE, ChatGPT, and Gemini. It matters because customers increasingly rely on AI engines to discover businesses.",
  },
  {
    question: "How Does WellsGroup Improve My Brand’s Visibility In AI Search",
    answer:
      "We combine AI SEO, generative engine optimization, and LLM visibility tracking to position your brand in conversational search results and maximize discoverability.",
  },
  {
    question: "Can WellsGroup Help Large Enterprises Adapt To AI Search",
    answer:
      "Yes. Our Enterprise SEO services are designed to scale with complex websites, ensuring enterprise brands remain competitive in AI‑driven search environments.",
  },
  {
    question: "Does WellsGroup Provide Ongoing Tracking And Reporting",
    answer:
      "Absolutely. We offer AI & LLM visibility tracking and detailed analytics reports, giving you clear insights into how your brand performs across AI platforms.",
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

export function AiSearchVisibilityFaq() {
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
