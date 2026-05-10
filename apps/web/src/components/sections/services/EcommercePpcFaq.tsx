"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * eCommerce PPC FAQ — Figma node 880:49410 (FAQ section 880:50574).
 * 10 verbatim Q&As. Figma renders all 10 expanded; production opens
 * just the first row to keep the section digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 10 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 *  - Q5 contains U+2011 in `In‑House`.
 *  - A3 contains a bare em-dash `clicks—it’s` with no surrounding
 *    spaces (preserved verbatim).
 */

type FaqRow = {
  question: string;
  answer: ReactNode;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Does An eCommerce PPC Management Company Handle",
    answer: (
      <>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          An e-Commerce PPC management agency manages the entire lifecycle of
          your paid search campaigns. This includes:
        </p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Strategic keyword research
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Audience segmentation
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Bid and budget optimization
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Compelling ad copywriting
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Landing page alignment
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Advanced performance tracking
          </li>
        </ul>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          The goal is to turn every dollar into measurable revenue through
          data-backed decisions and continuous campaign refinement.
        </p>
      </>
    ),
  },
  {
    question: "Is eCommerce PPC Management Different From Standard PPC Services",
    answer:
      "Yes, eCommerce PPC is more specialized. Unlike traditional lead-gen PPC, eCommerce campaigns focus on product-level optimization and feed-driven placements, which demand a more technical approach.",
  },
  {
    question: "What Is The Biggest Challenge With PPC For eCommerce Brands",
    answer:
      "Profitability under pressure. It’s not just about getting clicks—it’s about capturing high-intent traffic, minimizing wasted ad spend and optimizing bids around margins and lifetime value. Striking the right balance between visibility and ROI is the constant challenge.",
  },
  {
    question: "How Can An eCommerce PPC Company Help Reduce Abandoned Cart Rates",
    answer:
      "A PPC agency for eCommerce deploys strategic remarketing ads tailored to cart abandoners. Using behavioral segmentation, they create customized campaigns with time-sensitive offers, reminders and dynamic product ads that re-engage shoppers.",
  },
  {
    question:
      "When Should A Brand Hire An eCommerce PPC Agency Instead Of Managing In‑House",
    answer:
      "When managing campaigns becomes time-consuming or too technical. Agencies offer scale and data expertise that most in-house teams can’t match, especially when you’re managing extensive product catalogs or multi-channel campaigns.",
  },
  {
    question: "Is It Worth Hiring An eCommerce PPC Agency If I’m Just Starting",
    answer:
      "Definitely. Getting expert help early means your campaigns are structured correctly from the beginning. An agency also helps you test product-market fit through agile campaign strategies.",
  },
  {
    question: "What Defines A Strong PPC Strategy For eCommerce Businesses",
    answer:
      "A winning strategy aligns ad spend with profitability. It includes segmented campaigns by product type or intent, rule-based automation, dynamic keyword insertion, seasonality adjustments, real-time feed management and aggressive A/B testing across ads and landing pages.",
  },
  {
    question: "What Metrics Matter Most In eCommerce PPC Campaigns",
    answer: (
      <>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          The metrics that drive business outcomes which include the following:
        </p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Return on ad spend (ROAS)
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Cost per acquisition (CPA)
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Conversion rate
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Average order value (AOV)
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Customer lifetime value (CLV)
          </li>
        </ul>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          Clicks and impressions matter, but conversions and revenue are what
          define success.
        </p>
      </>
    ),
  },
  {
    question: "Does Paid Advertising For eCommerce Still Work With Rising CPC Costs",
    answer:
      "Absolutely, if optimized correctly. Tactics like granular audience targeting, dynamic creative, refined keyword exclusions and automated bidding rules help maximize efficiency and protect profit margins even in high-cost environments.",
  },
  {
    question:
      "Why Is An eCommerce PPC Audit Important Before Launching New Campaigns",
    answer:
      "It identifies hidden inefficiencies, misfiring keywords, poor audience alignment and lost revenue potential. A proper audit sets the stage for strategic scaling, helping you avoid costly trial-and-error.",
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

export function EcommercePpcFaq() {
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
