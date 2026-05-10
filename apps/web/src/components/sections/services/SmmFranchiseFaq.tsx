"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Franchise Social Media Marketing FAQ — Figma node 835:51948 (FAQ
 * section 835:53368). 10 verbatim Q&As. Figma renders all 10
 * expanded; production opens just the first row to keep the
 * section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "How Does Franchise Social Media Differ From Small Business Social Media Marketing?",
    answer:
      "Social media marketing for franchises requires balancing corporate brand guidelines with local market needs across multiple locations. Unlike single-location businesses, franchise marketing solutions must coordinate messaging, content approval processes and campaign execution across dozens or hundreds of locations while ensuring compliance with brand standards and local regulations.",
  },
  {
    question: "What Tools Does WellsGroup Use For Franchise Management?",
    answer:
      "WellsGroup utilizes advanced franchise social media management tools that enable centralized content creation, approval workflows and performance monitoring across all locations. Our franchise social media marketing software includes scheduling features, analytics dashboards and compliance monitoring systems that streamline the management process while maintaining brand consistency.",
  },
  {
    question: "Why Is Social Media Important For Franchises?",
    answer:
      "Social media for franchises ensures brand consistency while creating opportunities for local engagement. This balance helps franchise owners strengthen brand recognition and build customer loyalty on both national and community levels.",
  },
  {
    question: "How Can Digital Marketing Improve Local Engagement?",
    answer:
      "Digital marketing for franchise locations combines corporate messaging with local market insights to create more relevant content for each community. By leveraging local events, partnerships and community interests while maintaining brand standards, franchises can improve franchise social media engagement and build stronger relationships with their target audiences in each market.",
  },
  {
    question:
      "How Does WellsGroup Maintain Brand Consistency Across Locations?",
    answer:
      "WellsGroup’s approach to marketing for franchises includes developing comprehensive brand guidelines, content templates and approval workflows. We create standardized social media content that can be customized for local markets while ensuring all posts align with corporate messaging and compliance requirements across your entire franchise network.",
  },
  {
    question: "What Types Of Content Work Best For Franchise Businesses?",
    answer:
      "Social media for franchise businesses performs best with a mix of corporate brand content and location-specific posts. This includes behind-the-scenes content, local community involvement, customer testimonials, product highlights and educational content that positions your franchise as a trusted local expert while reinforcing the overall brand message.",
  },
  {
    question:
      "How Do You Measure Success In Franchise Social Media Marketing?",
    answer:
      "We track comprehensive metrics including engagement rates, lead generation, website traffic, brand mention sentiment and location-specific performance data. Our franchise social media marketing software provides detailed analytics that show both corporate-level trends and individual location performance, enabling data-driven optimization of your social media franchise marketing strategy.",
  },
  {
    question: "Can Individual Locations Create Their Own Content?",
    answer:
      "Yes, but within established guidelines. Our social media franchise marketing service includes training franchise owners on approved content creation, providing templates and brand assets and implementing approval processes for location-specific posts. This ensures local creativity while maintaining brand consistency and compliance across your franchise network.",
  },
  {
    question: "How Do You Customize Content For Different Markets?",
    answer:
      "WellsGroup’s franchise marketing solutions include a comprehensive market research for each location to understand local preferences, demographics and cultural nuances. We create content frameworks that can be adapted for local events, holidays, partnerships and community interests while maintaining consistent brand messaging and visual identity.",
  },
  {
    question:
      "Can WellsGroup Help With Franchise Social Media Advertising Campaigns?",
    answer:
      "Absolutely. Our social media franchise marketing services include comprehensive paid advertising management across multiple platforms. We create targeted campaigns that can be customized for individual markets while maintaining corporate messaging standards. This maximizes your advertising ROI across all franchise locations.",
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

export function SmmFranchiseFaq() {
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
