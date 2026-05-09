"use client";
import { ToggleIcon } from "@/components/ui/ToggleIcon";
import { useState } from "react";

/**
 * Google Ads Management FAQ — Figma node 802:20906 (FAQ section
 * 802:22702). 19 verbatim Q&As (largest FAQ block in the suite).
 * Figma renders all 19 expanded; production opens just the first row.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is the Difference Between SEO and Google Ads?",
    answer:
      "SEO builds long‑term organic visibility, while Google Ads delivers instant exposure through paid placements. Together, they create a balanced growth strategy.",
  },
  {
    question: "How Much Should I Spend on Google Ads?",
    answer:
      "Budgets vary by industry and goals. WellsGroup helps you allocate spend strategically to maximize ROI without overspending.",
  },
  {
    question: "Are Google Ads Effective for Small Businesses?",
    answer:
      "Yes. Google Ads is scalable, making it ideal for small businesses seeking immediate visibility and targeted leads.",
  },
  {
    question:
      "What’s the Benefit of Working With a Google Ads Expert Instead of Doing It Myself?",
    answer:
      "Experts optimize keywords, bids, and ad copy, ensuring campaigns deliver measurable results while saving you time and money.",
  },
  {
    question: "How Do I Know My Ads Are Working?",
    answer:
      "We provide transparent reporting on CTR, conversions, and ROI so you can see exactly how your ads perform.",
  },
  {
    question: "Can I Run Ads in Other Languages or Countries?",
    answer:
      "Absolutely. WellsGroup manages multilingual and international campaigns to expand your reach globally.",
  },
  {
    question: "Is Google Ads Only for eCommerce Businesses?",
    answer:
      "No. Google Ads benefits service providers, local businesses, B2B companies, and enterprises across industries.",
  },
  {
    question: "How Does Remarketing Work in Google Ads?",
    answer:
      "Remarketing re‑engages past visitors with tailored ads, keeping your brand top‑of‑mind and boosting conversions.",
  },
  {
    question: "How Do I Choose Between Google Ads Companies?",
    answer:
      "Look for certified expertise, transparent reporting, proven results, and flexible contracts.",
  },
  {
    question: "Do I Need Both Search and Display Ads?",
    answer:
      "Yes. Search ads capture high‑intent leads, while display ads build brand awareness across Google’s partner network.",
  },
  {
    question: "Why Is Google AdWords PPC Management Important?",
    answer:
      "Effective management ensures your budget is optimized, ads are compliant, and campaigns deliver measurable ROI.",
  },
  {
    question: "What Should I Look for in a Google Ads Marketing Agency?",
    answer:
      "Transparency, certified expertise, industry knowledge, and a track record of success.",
  },
  {
    question: "How Can a Google Ads Expert Agency Improve My Ad Performance?",
    answer:
      "By refining targeting, optimizing bids, and testing ad variations, WellsGroup improves CTR and conversions.",
  },
  {
    question: "What Makes the Best Google Ads Agency Stand Out?",
    answer:
      "A combination of technical expertise, creative ad copywriting, and data‑driven optimization.",
  },
  {
    question: "How Do Google Advertising Services Help My Business Grow?",
    answer:
      "They increase visibility, attract qualified leads, and deliver measurable revenue growth.",
  },
  {
    question:
      "What Should I Expect From a Google Advertising Agency During Onboarding?",
    answer:
      "A full campaign audit, keyword research, competitor analysis, and clear strategy roadmap.",
  },
  {
    question:
      "How Does an AdWords Marketing Company Manage Budgets Effectively?",
    answer:
      "By reallocating spend to high‑performing campaigns and reducing waste on underperforming ads.",
  },
  {
    question:
      "Is a Google Ads Advertising Agency Right for Local Business Campaigns?",
    answer:
      "Yes. Geo‑targeting ensures your ads reach customers in your specific area.",
  },
  {
    question:
      "What Are the Benefits of Hiring an AdWords Marketing Company for B2B Campaigns?",
    answer:
      "Target decision‑makers with precise messaging, shorten sales cycles, and generate qualified leads.",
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

export function GoogleAdsFaq() {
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
