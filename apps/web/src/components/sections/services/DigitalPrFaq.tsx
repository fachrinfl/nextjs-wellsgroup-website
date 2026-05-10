"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Digital PR FAQ — Figma node 869:44059 (FAQ section 869:45280).
 * 8 verbatim Q&As. Figma renders all 8 expanded; production opens
 * just the first row to keep the section digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 8 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Makes A Digital Public Relations Agency Different From A Traditional PR Firm",
    answer:
      "An online PR company focuses on internet visibility. It also prioritizes digital placements that generate measurable results, such as improved rankings and referral traffic.",
  },
  {
    question: "How Do Digital PR Agencies Measure Campaign Success",
    answer:
      "The success of a digital PR strategy is typically evaluated using metrics like backlink quality, domain authority improvement, keyword ranking gains and referral traffic. These data points help determine the overall impact on search performance.",
  },
  {
    question: "Can A Digital PR Agency Help Small Businesses Compete Online",
    answer:
      "Small businesses benefit significantly from targeted outreach, niche content placements and efficient strategies that level the playing field with larger competitors. A PR digital agency can secure earned media and links that build trust and drive traffic. These efforts help smaller brands gain visibility in competitive search environments.",
  },
  {
    question: "What Industries Benefit Most From Hiring A PR Firm",
    answer:
      "Industries like eCommerce, SaaS, healthcare, finance and professional services often rely on digital outreach to establish credibility and boost search rankings. These sectors are exceptionally competitive, making media coverage and backlinks valuable. A digital PR firm helps brands in these industries gain visibility and consumer trust through strategic exposure.",
  },
  {
    question: "What Does A Digital PR Service Typically Include",
    answer:
      "Typical services include outreach to journalists and bloggers, content creation, link building, influencer partnerships and brand monitoring. The goal is to earn editorial placements and backlinks from high-authority sources.",
  },
  {
    question: "How Does An Online PR Company Choose Media Targets",
    answer:
      "Media targets are selected based on audience relevance, publication authority and alignment with a brand’s messaging and goals. The digital public relations agency researches outlets whose readership matches the client’s target market.",
  },
  {
    question: "What Is Digital PR Link Building And Why Is It Valuable",
    answer:
      "This tactic helps secure authoritative backlinks that improve SEO. These act as trust signals to search engines, improving rankings and visibility. It also drives referral traffic from reputable sources, increasing brand exposure.",
  },
  {
    question:
      "Are Digital PR Agencies Equipped To Handle Online Reputation Crises",
    answer:
      "Yes, digital PR agencies often deploy reputation management strategies to address public sentiment. Digital PR teams monitor negative press and work proactively to control the narrative.",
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

export function DigitalPrFaq() {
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
