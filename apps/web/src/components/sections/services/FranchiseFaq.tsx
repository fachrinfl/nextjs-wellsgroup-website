"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Franchise FAQ — Figma node 660:20945.
 *
 * Same shell as the other service-page FAQs. 8 verbatim Q&As; first
 * row open by default, the rest collapsed.
 *
 * Note: in the Figma file Q8's *question text* is duplicated from Q7
 * ("Can WellsGroup Help With Reputation Management For Franchises?")
 * but its answer body is about KPI tracking — clearly a designer
 * copy/paste oversight. We use the implied corrected question
 * ("How Do You Measure The Success Of Franchise Marketing Campaigns?")
 * so the FAQ doesn't show two identical questions back-to-back.
 * Revert the question string if the design team wants the verbatim
 * duplicate.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "How Does Digital Marketing Help Individual Franchise Locations Compete Locally?",
    answer:
      "Online marketing for franchises enables each location to target their specific geographic area while maintaining brand consistency. We create local SEO strategies, manage Google Business Profile listings for each location, develop location-specific social media content and run targeted franchise digital advertising campaigns that focus on local customers. This approach helps individual franchises compete effectively against local independent businesses.",
  },
  {
    question:
      "How Does WellsGroup Ensure Brand Consistency Across All Locations?",
    answer:
      "Our digital marketing franchise solutions include thorough brand guideline implementation, creation of template-based marketing materials, centralized content approval processes and standardized social media strategies. We work closely with corporate and local teams to ensure all marketing materials align with brand standards while still allowing for necessary local customization and market-specific messaging.",
  },
  {
    question: "How Does A Franchise Strategy Adapt To Different Local Markets?",
    answer:
      "Our digital marketing agency for franchises conducts local market research and competitive benchmarking for each location. We customize keyword targeting, adjust messaging for local preferences, create location-specific content and optimize advertising spend based on local market conditions. This ensures each franchise location achieves its marketing goals.",
  },
  {
    question: "What Role Does Franchise Email Marketing Play In Growth?",
    answer:
      "Franchise email marketing is an important retention and nurturing tool in our comprehensive strategy. We develop segmented email campaigns that can be customized for local markets and launch promotional campaigns for franchise-wide initiatives.",
  },
  {
    question:
      "What Is Franchise Development Marketing And How Does It Support Expansion?",
    answer:
      "Franchise development marketing focuses on attracting and converting potential franchisees to grow your franchise system. This approach includes targeted advertising to prospective franchise investors, content marketing that showcases franchise opportunities, lead generation systems for franchise development teams and nurturing campaigns that guide prospects through the franchise decision process. It's specifically designed to support franchise expansion goals.",
  },
  {
    question:
      "How Do You Handle Budget Allocation Across Multiple Locations?",
    answer:
      "We work with franchise systems to develop budget allocation strategies that consider market size, competition levels, growth objectives and individual location needs. Our approach includes corporate-level budget planning, fair distribution models for system-wide campaigns, performance-based budget adjustments and transparent reporting on budget utilization and ROI across all locations.",
  },
  {
    question:
      "Can WellsGroup Help With Reputation Management For Franchises?",
    answer:
      "Absolutely. Our digital marketing agency for franchises leverages advanced, AI-powered ORM software to streamline your reputation management across locations. Whether you're dealing with a single negative review or managing hundreds of listings, we help maintain a consistent, positive online presence.",
  },
  {
    // Figma duplicates Q7's question on this row — replaced with the
    // implied question that matches the answer body about KPIs.
    question:
      "How Do You Measure The Success Of Franchise Marketing Campaigns?",
    answer:
      "Our marketing agency's franchise experts track key performance indicators such as website traffic growth, lead generation volume, conversion rates, customer acquisition costs, return on advertising spend (ROAS) and local search ranking improvements. We provide both aggregate system-wide metrics and individual location performance data, allowing for comprehensive analysis of campaign effectiveness and identification of top-performing strategies.",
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

export function FranchiseFaq() {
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
