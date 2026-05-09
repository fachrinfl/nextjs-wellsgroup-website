"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Franchise PPC Marketing FAQ — Figma node 815:46711 (FAQ section
 * 815:48341). 11 verbatim Q&As. Figma renders all 11 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Makes PPC For Franchises Different From Other Paid Advertising Approaches?",
    answer:
      "This approach requires strategic oversight to coordinate campaigns across multiple locations. Each franchise benefits from localized keyword targeting, but the central strategy must balance brand-wide consistency with location-specific goals.",
  },
  {
    question:
      "Why Should I Work With A Franchise PPC Marketing Agency Instead Of Managing Ads In‑House?",
    answer:
      "Internal teams often lack access to specialized tools and cross-location reporting systems. Partnering with professionals ensures better visibility into performance trends while freeing up staff to focus on operations.",
  },
  {
    question:
      "How Does A Franchise Advertising Agency Contribute Beyond Digital Ad Campaigns?",
    answer:
      "Agencies often combine digital media expertise with traditional marketing tactics such as direct mail, radio or community sponsorships. This mix supports a broader brand presence and helps connect with local audiences offline as well.",
  },
  {
    question:
      "What Is The Role Of A Franchise Google Ads Agency In Scaling A Brand?",
    answer:
      "Beyond optimizing keyword bids, they also manage advanced audience segmentation, including customer match lists and geo-fencing. These techniques allow national brands to penetrate local markets with precision.",
  },
  {
    question:
      "How Does A Franchise PPC Marketing Company Approach Budgeting Differently?",
    answer:
      "Many recommend a tiered budget strategy, where corporate funds support overarching campaigns while local owners invest in regional ads. A dual funding model maximizes exposure without straining individual locations.",
  },
  {
    question:
      "What Advantages Do Franchise PPC Marketing Services Offer Multi‑Location Businesses?",
    answer:
      "Centralized campaign dashboards allow owners to compare performance between locations. Transparency encourages healthy competition among franchisees and highlights areas where additional support may be needed.",
  },
  {
    question: "How Effective Is Paid Search For Franchises When Entering New Markets?",
    answer:
      "It accelerates brand awareness in regions where organic visibility has yet to develop. It also allows businesses to quickly test demand in emerging markets before committing to larger expansions.",
  },
  {
    question: "How Do Google Ads For Franchises Support Seasonal Promotions?",
    answer:
      "These campaigns are highly adaptable, allowing short-term initiatives for seasonal offers. Ad schedules and location targeting ensure promotions run only when and where they’re most relevant, preventing wasted ad spend.",
  },
  {
    question:
      "Why Is Franchise Advertising Important For Maintaining Local Customer Relationships?",
    answer:
      "It fosters community trust by tailoring messages to regional cultures, values, and demographics. This local sensitivity strengthens customer loyalty while reinforcing the overall identity.",
  },
  {
    question:
      "How Does PPC For Franchise Marketing Support Both B2B And B2C Models?",
    answer:
      "It adapts easily to different business models. For B2C, it can emphasize promotions or limited-time offers, while for B2B, it often highlights consultations, demos or partnerships.",
  },
  {
    question: "What Are The Characteristics Of The Best Franchise Ads?",
    answer:
      "They are built on authentic storytelling. Strong campaigns feature customer testimonials, highlight local success stories and incorporate dynamic formats such as video or interactive banners that keep users engaged.",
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

export function FranchisePpcFaq() {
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
