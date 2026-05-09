"use client";
import { ToggleIcon } from "@/components/ui/ToggleIcon";
import { useState } from "react";

/**
 * Search Engine Marketing FAQ — Figma node 769:39986 (FAQ section
 * 769:41305). 9 verbatim Q&As. Figma renders all 9 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "How Do I Determine the Right Budget for My SEM Campaigns?",
    answer:
      "Your SEM campaign budget depends on several factors, including your business goals, competition and expected return on investment. Our search engine advertising agency begins with an in-depth consultation to understand your campaign goals and establish a clear budget. We will start with a modest budget that allows for adequate data collection and testing across different keywords and ad variations. Our search engine marketing experts will monitor performance closely and gradually increase spending on high-performing campaigns while reducing the budget in underperforming areas.",
  },
  {
    question: "How Do You Measure Success in SEM?",
    answer:
      "Campaign success is measured through metrics such as click-through rate (CTR), conversion rates, cost per click (CPC) and return on ad spend (ROAS). Platforms like Google Ads also provide detailed reports on impressions, ad position and engagement. Our services include regular search engine marketing analysis and campaign tracking to identify what’s working, what needs adjustment and how to improve future ad campaigns.",
  },
  {
    question: "Do Small Businesses Benefit from SEM?",
    answer:
      "Absolutely. Search engine marketing service allows small businesses to compete with larger brands by targeting specific local markets or niche keywords. With strategic budgeting and smart keyword choices, small businesses can drive traffic, attract new customers and generate high-quality leads without needing a massive marketing budget.",
  },
  {
    question: "What Should I Look for in a SEM Management Agency?",
    answer:
      "Partner with a search engine marketing firm with a proven track record, transparent pricing, clear communication and dedicated account managers. A reputable SEM advertising agency takes the time to understand your business goals and offers tailored strategies to your industry and audience.",
  },
  {
    question: "How Do I Know if a Search Engine Marketing Firm Is Trustworthy?",
    answer:
      "Check the search engine marketing digital agency’s reviews, case studies and client testimonials. Ask if they are certified by industry giants like Google. A trustworthy search engine marketing company won’t promise unrealistic results or hide behind jargon. They should explain their strategies clearly and involve you in decision-making.",
  },
  {
    question: "How Does WellsGroup’s SEM Approach Differ from Other Agencies?",
    answer:
      "Our SEM advertising agency takes a data-driven approach rather than using generic templates. We begin with a comprehensive market research and competitor analysis to identify unique opportunities. We also provide transparent reports with actionable insights to guide your next strategies.",
  },
  {
    question: "Can SEM Work Alongside My Existing SEO Efforts?",
    answer:
      "Absolutely. SEM and SEO are complementary strategies that work best when implemented together. While SEO builds long-term organic visibility, SEM provides immediate traffic and conversions. Our search engine advertising agency leverages insights from SEM campaigns to inform our SEO strategy. Many of our most successful clients use both services simultaneously to build sustainable growth.",
  },
  {
    question:
      "Do You Offer Month‑to‑Month Contracts or Require Long‑Term Commitments?",
    answer:
      "No. Our SEM management agency offers flexible engagement options without locking you into rigid contracts. You can cancel your SEM marketing services at any time. While we recommend giving campaigns at least three months to properly test and optimize for best results, there’s no contractual obligation to continue if you’re not satisfied.",
  },
  {
    question: "What Platforms Do Your SEM Consulting Services Include?",
    answer:
      "Our search engine marketing consulting services primarily focus on Google Ads. Depending on your target audience and industry, we may also recommend incorporating other platforms, such as Amazon Advertising for eCommerce businesses. Each platform is strategically selected based on where your ideal customers are searching and which will deliver the highest return on your investment.",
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

export function SemFaq() {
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
