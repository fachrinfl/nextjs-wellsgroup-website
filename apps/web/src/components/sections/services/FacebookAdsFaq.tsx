"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

import type { ReactNode } from "react";

/**
 * Facebook Advertising FAQ — Figma node 838:74312 (FAQ section
 * 838:76007). 18 verbatim Q&As. Figma renders all 18 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - A3 bullet 3 says `Multiple images or videos in one ads`
 *    (extra `s`, kept verbatim).
 *  - A6 says `The best Facebook AD agency` (uppercase mid-sentence).
 *  - Q15 has a subject-verb mismatch `What Does Facebook Ad Services
 *    Usually Include?`.
 *  - A4 uses curly quotes around `“Automatic Placements”`.
 */

type FaqRow = {
  question: string;
  answer: ReactNode;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Types Of Businesses Can Benefit From WellsGroup’s Facebook Advertising Service?",
    answer:
      "Our Facebook advertising company’s Facebook ad services are designed for businesses of all sizes and industries. Whether you manage a local shop, eCommerce brand or a multi-location enterprise, we tailor our approach to help you reach your specific audience, increase brand awareness and drive conversions.",
  },
  {
    question: "How Much Does Facebook Advertising Cost?",
    answer:
      "Facebook advertising costs can vary widely. You can start with as little as $1 per day, and the total spend depends on factors such as your ad budget, campaign objectives, target audience and competition. Ad costs are typically charged per impression (CPM), per click (CPC) or per action (CPA). Schedule a consultation with our Facebook ads agency to discuss your project.",
  },
  {
    question: "What Types Of Ads Are Available On Facebook?",
    answer: (
      <>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          Facebook offers various ad formats, including:
        </p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Image ads: Single image with text and a CTA
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Video ads: Engaging videos, ideal for storytelling
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Carousel ads: Multiple images or videos in one ads
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Collection ads: Allow users to browse a product catalog
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Slideshow ads: Videos made from multiple images
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Stories ads: Full-screen vertical ads for Stories
          </li>
        </ul>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          Our Facebook marketing company will work closely with you to determine
          the most appropriate ad type for your purpose.
        </p>
      </>
    ),
  },
  {
    question:
      "What Are Facebook’s Ad Placements, And Which Should I Use?",
    answer:
      "Facebook ads can appear in different placements, including the Facebook feed, Stories, Messenger, Instagram and Audience Network. The best placement depends on your target audience and goals. You can use “Automatic Placements” to let Facebook optimize based on your objectives. Our Facebook marketing agency can also help you manually select specific placements. Schedule a call with our Facebook ad agency to learn more.",
  },
  {
    question: "Does WellsGroup Offer Services Beyond Facebook Advertising?",
    answer:
      "Yes, our Facebook advertising agency provides a full suite of digital marketing services, including Instagram and LinkedIn advertising, SEO, content creation, web design and more. Contact our Facebook ad company today to find out how we can help your business grow with an integrated marketing strategy.",
  },
  {
    question:
      "What Makes A Facebook Ads Management Agency Valuable For Businesses?",
    answer:
      "An FB ads agency combines strategy and execution. Instead of relying on trial-and-error, businesses gain access to experienced teams that understand audience behavior and the latest advertising formats. The best Facebook AD agency can manage creative production and run split tests to identify what works best. This approach accelerates growth in competitive markets.",
  },
  {
    question: "How Can A Consultant Support My Campaign?",
    answer:
      "A Facebook advertising consultant provides personalized guidance that often complements in-house marketing teams. For example, they may refine audience segments, recommend budget reallocations or advise on creative that resonates better with customers. Facebook ad management services also stay updated on platform changes, so businesses can avoid common pitfalls and maintain long-term performance.",
  },
  {
    question: "Why Should I Choose A Firm Over Managing Ads In‑House?",
    answer:
      "A Facebook marketing firm offers scalability and resources that internal teams may not have. Firms bring access to advanced analytics tools, creative specialists and dedicated account managers who monitor campaigns daily. The best Facebook ads agency also provides fresh insights gained from running campaigns across multiple industries, giving clients a competitive advantage.",
  },
  {
    question:
      "What Do Agencies That Offer Facebook Ads Services Typically Provide?",
    answer:
      "Facebook advertising agencies provide end-to-end campaign management. Services often include research on competitors, creative design tailored for different ad formats, A/B testing and continuous performance monitoring. The benefit of working with Facebook advertising agencies is their ability to handle both the creative and technical aspects, from eye-catching visuals to pixel tracking and retargeting.",
  },
  {
    question: "How Does A Consultant Differ From An Agency?",
    answer:
      "A Facebook ads consultant typically operates independently or as part of a small team. They are ideal for businesses that want expert input without committing to a full-scale service contract. In contrast, an agency provides larger support structures, with creative teams, copywriters and analysts. A freelance Facebook ads service provider can be cost-effective for businesses looking for strategic adjustments rather than complete management.",
  },
  {
    question: "What Is Included In Management Services?",
    answer:
      "Facebook advertising management typically includes every step of the campaign lifecycle. This involves strategy development, audience research, ad creation, budget allocation, performance tracking and reporting. Ongoing Facebook ads management services ensure campaigns evolve with shifting trends and algorithm updates.",
  },
  {
    question: "Why Would A Business Need Facebook Ad Services?",
    answer:
      "An advertising agency Facebook solution offers both creativity and technical skill. Businesses may have strong products but lack the time or expertise to communicate effectively with audiences. By working with professionals, companies gain access to advanced targeting strategies, engaging creative campaigns and optimized ad delivery.",
  },
  {
    question:
      "How Does A Facebook Ads Management Service Provider Benefit Online Stores?",
    answer:
      "An eCommerce Facebook ad agency specializes in driving sales for online retailers. They use tools like dynamic product ads and retargeting campaigns to reach customers at different stages of the buying journey. The best Facebook advertising agency can also analyze purchasing behavior and deliver highly relevant ads encouraging repeat purchases.",
  },
  {
    question: "What Is The Role Of A PPC Agency?",
    answer:
      "A Facebook PPC agency focuses on maximizing efficiency in pay-per-click advertising. Professionals also provide detailed reports showing how each dollar is spent, helping businesses make data-driven decisions. Their ability to continually optimize ads ensures businesses get the best returns.",
  },
  {
    question: "What Does Facebook Ad Services Usually Include?",
    answer:
      "A Facebook ad service often includes research, creative design, ad setup, and ongoing campaign adjustments. Businesses may also receive detailed reports and strategy sessions depending on the provider. A comprehensive service ensures that campaigns are not only launched effectively but also monitored and improved continuously to keep pace with competitors and shifting consumer behavior.",
  },
  {
    question: "When Should I Consider Working With An Agency?",
    answer:
      "An advertising agency for Facebook becomes essential when a business wants to scale beyond simple boosted posts. Agencies bring expertise in structuring campaigns, advanced targeting and multi-layered funnels.",
  },
  {
    question: "How Does A Marketing Company Measure Success?",
    answer:
      "A Facebook ads marketing company measures success using performance metrics such as return on ad spend (ROAS), customer acquisition cost (CAC) and engagement rates. They provide detailed dashboards and reporting tools that help businesses track progress over time.",
  },
  {
    question: "What Sets Experts Apart?",
    answer:
      "Facebook advertising experts stand out because of their depth of knowledge and ability to adapt quickly. They understand how algorithm updates affect ad delivery, which ad formats perform best for specific industries, and how to scale campaigns responsibly.",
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
        <div className="subservices-enter flex flex-col gap-[12px] items-start relative shrink-0 w-full">
          {typeof row.answer === "string" ? (
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {row.answer}
            </p>
          ) : (
            row.answer
          )}
        </div>
      ) : null}
    </div>
  );
}

export function FacebookAdsFaq() {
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
