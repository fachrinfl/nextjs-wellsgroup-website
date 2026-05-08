"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Custom Website Design FAQ — Figma node 646:9247.
 *
 * Same shell as `WebDesignFaq` / `BrandingFaq` (cream-on-cream
 * `bg-[#f6f4f1] p-[80px]`, inner `w-[940px]`, `gap-[32px]`, `border-b`
 * row separators) so every service-page FAQ reads identically. Toggle
 * uses the shared `<ToggleIcon expanded />`. The Figma source renders
 * all 5 rows expanded by default; for production we open just the
 * first one so the page lands with one answer visible without
 * dominating the section.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is The Cost Of Custom Website Design In 2026?",
    answer:
      "The cost of custom website design in 2026 depends on features, complexity, and agency expertise. Contact us for a personalized quote and expert guidance.",
  },
  {
    question: "How Long Does It Take To Create A Custom Website?",
    answer:
      "The timeline for creating a custom website depends on its complexity. A basic website typically takes 2–4 weeks to complete, while a more advanced site with custom features and functionality may take 6–12 weeks or even longer, depending on the specific requirements.",
  },
  {
    question: "What Are The Benefits Of Custom Website Design?",
    answer:
      "With a custom website, you get a unique, brand-aligned design, better functionality, improved user experience and scalability compared to template-based solutions.",
  },
  {
    question: "Why Is SEO Important For Custom Website Design?",
    answer:
      "SEO ensures that a custom website is optimized for search engines, improving visibility, driving organic traffic, and enhancing user engagement and conversions.",
  },
  {
    question: "How Do I Choose The Right Custom Website Design Company?",
    answer:
      "Look for a company with a proven track record, strong portfolio and expertise in SEO and user experience. WellsGroup Internet Marketing Agency offers expert custom web design solutions that combine creativity, functionality and SEO to help businesses grow.",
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

export function CustomWebsiteFaq() {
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
