"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

import type { ReactNode } from "react";

/**
 * Instagram Advertising FAQ — Figma node 869:42076 (FAQ section
 * 869:43297). 8 verbatim Q&As. Figma renders all 8 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 8 questions end with `?` — every question is a
 *    Title-Case statement-shaped string. Same authoring pattern as
 *    the Twitter (X) sister page.
 *  - A3 ends with an exclamation mark (`Reach out to us. We’re
 *    more than happy to help you!`).
 */

type FaqRow = {
  question: string;
  answer: ReactNode;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Types Of Ads Can You Run On Instagram",
    answer: (
      <>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          Instagram offers several ad formats to suit different campaign
          objectives. These include:
        </p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Photo Ads: Share a single image to showcase your products or
            services.
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Video Ads: Use video to tell a story, demonstrate a product or
            captivate viewers with motion.
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Carousel Ads: Display multiple images or videos within one ad to
            highlight different products or features.
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Stories Ads: Reach users with full-screen ads that appear between
            Instagram Stories.
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Reels Ads: Engage viewers through short, vertical videos within
            the Reels feed.
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Shopping Ads: Allow users to purchase directly from your ads if
            you have an Instagram shop.
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "How Does Instagram Ad Targeting Work",
    answer:
      "Instagram uses Facebook’s powerful ad-targeting platform, allowing you to reach prospects based on demographics, interests, location, behavior and more. You can also create Custom Audiences to target users who have interacted with your business before or Lookalike Audiences to reach users similar to your existing customers.",
  },
  {
    question:
      "Do I Need An Instagram Advertising Agency To Run Successful Campaigns",
    answer:
      "While it’s possible to manage Instagram advertising in-house, working with an experienced Instagram ads agency like WellsGroup can provide significant benefits, including strategic expertise, creative excellence, proven processes and time-saving convenience. Have questions? Our social media agency’s Instagram team is here to help. Reach out to us. We’re more than happy to help you!",
  },
  {
    question: "Why Is Instagram Marketing For Business Important Today",
    answer:
      "Instagram marketing helps companies remain competitive in a marketplace where visuals shape consumer decisions. It also allows brands to influence purchase behavior and maintain visibility where customers spend significant daily screen time.",
  },
  {
    question:
      "What Are The Key Components Of A Successful Instagram Marketing Strategy",
    answer:
      "A good strategy should include audience research, content mapping, creative testing and conversion tracking. Partnering with experts who provide top Instagram marketing services ensures these elements work together seamlessly to deliver consistent and measurable results. Each step builds toward sustained growth instead of one-off campaign wins.",
  },
  {
    question: "How Can Advertising On Instagram Strengthen Customer Loyalty",
    answer:
      "Instagram advertising allows businesses to nurture repeat engagement with tailored offers. Customers who see consistent value through promotions are more likely to develop long-term brand loyalty.",
  },
  {
    question:
      "What Are The Benefits Of Using Paid Advertising On Instagram For Product Launches",
    answer:
      "During a launch, it helps businesses generate immediate buzz. Ads can be directed toward lookalike audiences or retargeting groups to boost awareness and drive quick adoption.",
  },
  {
    question: "How Do Instagram Marketing Ads Differ From Organic Posts",
    answer:
      "Ads give you direct access to audiences outside your current followers, while organic posts mainly rely on reach through your community. They also provide advanced analytics that can’t be tracked from organic content alone.",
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

export function InstagramAdsFaq() {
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
