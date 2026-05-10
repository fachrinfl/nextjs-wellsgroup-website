"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * AI & LLM Visibility Tracking FAQ — Figma node 898:67579 (FAQ
 * section 898:69839). 5 verbatim Q&As. Figma renders all 5 expanded;
 * production opens just the first row to keep the section digestible.
 *
 * Note: per Figma authoring all 5 questions lack trailing `?` marks.
 * Rendered verbatim; flagged in spec for copy team.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is AI & LLM Visibility Tracking",
    answer:
      "It’s the process of monitoring how your brand appears in AI search engines and large language models (LLMs) like Google AI Overviews, Bing Copilot, ChatGPT, and Perplexity. WellsGroup helps you understand citations, mentions, and recommendations that influence customer decisions.",
  },
  {
    question: "Why Does My Business Need AI Visibility Tracking",
    answer:
      "As AI platforms become trusted sources of information, your brand’s presence in these results directly impacts traffic, leads, and perception. Without tracking, you risk losing visibility and market share to competitors.",
  },
  {
    question: "Which Platforms Does WellsGroup Monitor",
    answer:
      "WellsGroup tracks visibility across Google AI Mode & Overviews, Bing Copilot, ChatGPT, Perplexity, Meta AI (Facebook, Instagram, WhatsApp), and Apple Intelligence — ensuring your brand is discoverable wherever people search.",
  },
  {
    question: "How Does WellsGroup Improve My Visibility",
    answer:
      "We combine audits, optimization strategies, prioritized actions, and AI visibility tracking to strengthen the signals that AI engines rely on. This ensures your brand earns authority, trust, and citations in AI search results.",
  },
  {
    question: "Can WellsGroup Provide Reporting And Insights",
    answer:
      "Yes. Our OmniSEO® dashboards deliver transparent, real‑time reporting with competitor benchmarking, funnel tracking, and actionable insights — so you can connect AI mentions directly to business outcomes.",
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

export function AiLlmVisibilityTrackingFaq() {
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
