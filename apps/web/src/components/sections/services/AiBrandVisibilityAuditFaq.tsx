"use client";
import { ReactNode, useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * AI Brand Visibility Audit FAQ — Figma node 898:71154 (FAQ section
 * 898:73561). 3 verbatim Q&As. Figma renders all 3 expanded;
 * production opens just the first row to keep the section digestible.
 *
 * Notes:
 *  - All 3 questions lack trailing `?` per Figma (CMS authoring quirk;
 *    rendered verbatim, flagged in spec).
 *  - Q2 contains a `<ul>` with 7 bullet items.
 *  - Q3 has 3 stacked paragraphs; Figma uses a U+200B zero-width-space
 *    paragraph between P1 and P3 as a visual gap — replaced here with
 *    the natural `gap-[12px]` between paragraph elements.
 */

type FaqRow = {
  question: string;
  answer: ReactNode;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Are AI Search Visibility Audit Services",
    answer:
      "AI search visibility audit services help brands understand the prevalence and sentiment around their brand in AI-powered experiences, like on ChatGPT or AI Overviews.",
  },
  {
    question: "Who Should Get An AI Brand Visibility Audit",
    answer: (
      <>
        <p>AI brand visibility audits are useful for companies:</p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          <li>Competing in saturated markets</li>
          <li>Losing organic traffic and visibility</li>
          <li>Operating in multiple locations</li>
          <li>Rebranding or merging</li>
          <li>Targeting multiple customer segments</li>
          <li>Considering or launching a new product or service</li>
          <li>Preparing for an acquisition, funding, or IPO</li>
        </ul>
      </>
    ),
  },
  {
    question: "How Long Does An AI Brand Visibility Audit Take",
    answer: (
      <>
        <p>
          {
            "An AI brand visibility audit typically takes 30 business days. This amount can vary based on the business size, brand portfolio (if applicable), and time of year."
          }
        </p>
        <p>For the most accurate answer, contact us.</p>
      </>
    ),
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
        <div className="subservices-enter flex flex-col gap-[12px] items-start relative shrink-0 w-full font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {typeof row.answer === "string" ? (
            <p className="w-full">{row.answer}</p>
          ) : (
            row.answer
          )}
        </div>
      ) : null}
    </div>
  );
}

export function AiBrandVisibilityAuditFaq() {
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
