"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Franchise SEO FAQ — Figma node 720:26967 (FAQ section 720:28286).
 *
 * 8 verbatim Q&As. Figma renders all 8 expanded; production opens just
 * the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "How Does SEO for Franchises Differ From Small Business SEO?",
    answer:
      "Franchise SEO focuses on multi-location visibility, brand consistency, and scalable strategies, while small business SEO typically targets a single market or location.",
  },
  {
    question: "How Do You Ensure Brand Consistency Across Multiple Locations?",
    answer:
      "We establish strict branding guidelines, unified content strategies, and centralized data management systems to keep your franchise identity consistent everywhere.",
  },
  {
    question: "Can WellsGroup Manage SEO for Hundreds of Franchise Locations?",
    answer:
      "Yes. Our dedicated strategists and tracking systems allow us to manage large-scale campaigns while treating each franchise location as a unique business unit.",
  },
  {
    question: "Do You Provide Franchise SEO Services for All Industries?",
    answer:
      "Absolutely. We work with diverse sectors including healthcare, retail, eCommerce, entertainment, and professional services.",
  },
  {
    question: "Will Franchise SEO Help My Locations Outrank Local Competitors?",
    answer:
      "Yes. By combining local SEO, review management, and geo-specific content, we help your franchise outperform competitors in targeted markets.",
  },
  {
    question:
      "How Do You Handle Franchise SEO for Businesses With Different Services at Different Locations?",
    answer:
      "We customize strategies per location while maintaining overall brand consistency, ensuring each service offering is optimized for its local audience.",
  },
  {
    question: "How Do You Measure the Success of SEO for Franchise Websites?",
    answer:
      "We track rankings, organic traffic, conversions, and engagement metrics, providing transparent reports that show measurable growth.",
  },
  {
    question: "Can I Track SEO Performance Per Franchise Location?",
    answer:
      "Yes. Our reporting systems allow you to monitor performance at both the corporate and individual franchise level.",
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

export function FranchiseSeoFaq() {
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
