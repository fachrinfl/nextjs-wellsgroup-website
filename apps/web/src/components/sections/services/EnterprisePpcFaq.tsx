"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Enterprise PPC Marketing FAQ — Figma node 816:51978 (FAQ section
 * 816:53293). 6 verbatim Q&As. Figma renders all 6 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Does A PPC Agency For Enterprise Business Do?",
    answer:
      "A PPC agency for enterprise develops and manages large-scale advertising campaigns tailored to complex business structures. Unlike standard providers, it focuses on advanced keyword strategies and cross-platform visibility.",
  },
  {
    question: "How Can A PPC Company For Enterprise Help My Business?",
    answer:
      "A PPC company works to scale established brands by combining data-driven insights with advanced targeting methods. They handle everything from keyword research to multi-location campaign optimization. With dedicated account management, such companies provide continuous performance reviews and reporting, ensuring your campaigns attract qualified leads and reduce wasted ad spend.",
  },
  {
    question: "Why Should I Invest In PPC Services For Enterprise?",
    answer:
      "PPC services for enterprise allow businesses to reach larger audiences faster than organic methods alone. These services provide precise demographic, geographic and interest-based targeting, enabling campaigns to align with the decision-making process of high-value customers.",
  },
  {
    question: "What Is Included In Enterprise AdWords Management?",
    answer:
      "AdWords management involves a comprehensive approach to paid search campaigns. It often requires keyword discovery, bid adjustments, negative keyword filtering and dynamic ad copy testing. Enterprise-level management also uses advanced analytics and attribution modeling to connect ad spend directly to revenue, allowing businesses to make more profitable decisions.",
  },
  {
    question:
      "Why Choose An Enterprise Marketing Agency Over A Standard Provider?",
    answer:
      "An enterprise marketing company goes beyond traditional campaign execution by offering integrated strategies that align PPC with SEO, content and social media. This holistic approach ensures consistent branding across channels and stronger overall visibility.",
  },
  {
    question: "How Does An Enterprise Advertising Agency Create Value?",
    answer:
      "A PPC company for enterprise provides value through end-to-end campaign execution across platforms such as Google, Bing, Amazon and social media. They deliver highly customized targeting strategies, advanced creative development and A/B testing to boost engagement.",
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

export function EnterprisePpcFaq() {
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
