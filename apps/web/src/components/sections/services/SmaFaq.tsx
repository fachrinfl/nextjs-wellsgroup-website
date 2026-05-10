"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Social Media Advertising FAQ — Figma node 838:68304 (FAQ section
 * 838:69446). 11 verbatim Q&As. Figma renders all 11 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Q4 answer preserves the Figma copy bug `…overall ROI. our Facebook
 * ads management experts review…` (lowercase `our` after a period).
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Makes WellsGroup Different From Other Social Media Advertising Agencies?",
    answer:
      "WellsGroup is a full-service social media advertising firm. We combine data analytics, creative expertise, platform-specific knowledge and years of industry experience to develop customized social media and Facebook ad management services that align with your business objectives. Our social media paid marketing service includes regular performance reviews, transparent reporting and continuous optimization to ensure your campaigns consistently deliver measurable results.",
  },
  {
    question: "Which Social Media Platforms Do You Manage Advertising On?",
    answer:
      "Our social advertising services cover almost all major platforms, including Facebook, Instagram, LinkedIn, X and Pinterest. We evaluate which platforms will best reach your target audience based on demographic data, user behavior and your specific business goals. Our social media ad management experts are certified specialists across all these networks, ensuring your Twitter ad campaign and other initiatives leverage the unique features and targeting capabilities of each platform.",
  },
  {
    question: "How Much Does Social Media Advertising Cost With WellsGroup?",
    answer:
      "Our social media ad services are tailored to your financial capacity and business needs. Instagram advertising cost, for instance, depends on your industry, audience targeting and campaign objectives. Contact our Pinterest ads agency to discuss your next ad campaign.",
  },
  {
    question: "How Do You Measure The Success Of Paid Social Media Campaigns?",
    answer:
      "As a results-driven Facebook advertising management company, we establish clear key performance indicators (KPIs) aligned with your business goals before launching campaigns. Our comprehensive reporting dashboard tracks metrics including engagement rates, click-through rates, conversion rates, cost per acquisition and overall ROI. our Facebook ads management experts review these metrics, identify trends and implement strategic adjustments. This data-focused methodology ensures your social media ads investment delivers tangible business outcomes.",
  },
  {
    question:
      "How Long Does It Take To See Results From Social Media Ads Service?",
    answer:
      "Our paid social media services are designed to build momentum over time. Performance typically improves month over month as we gather data, refine targeting and optimize creative assets. The specific timeline varies based on factors including your industry, competition level, budget and campaign objectives when advertising on Facebook and other social media platforms.",
  },
  {
    question:
      "Do You Handle All Aspects Of Social Media Ad Creation And Management?",
    answer:
      "Yes, our social advertising services cover the entire campaign lifecycle. From audience research and strategy development to creative production, campaign setup, ongoing optimization and performance reporting, our paid social agency manages every aspect of your campaign so you can focus on running your business.",
  },
  {
    question:
      "How Does Your Paid Media Agency Target The Right Audience For My Business?",
    answer:
      "Our paid social consultant experts employ a multi-layered targeting approach that combines demographic data, interest-based targeting, behavioral signals and customer lookalike modeling. We begin by analyzing your existing customer base to identify key characteristics and then leverage each platform’s advanced targeting capabilities to reach similar high-value prospects. The social media and Twitter advertising cost you pay for includes continuous refinement of these audience segments based on performance data, ensuring your budget is always directed toward the most responsive and high-converting users.",
  },
  {
    question:
      "What Types Of Businesses Benefit Most From Working With A Paid Social Company?",
    answer:
      "Any business looking to increase brand awareness, generate leads, drive website traffic or boost sales can benefit from working with our social media advertising company. Our client portfolio includes B2B companies, eCommerce businesses, local service providers, enterprises and major brands. As a versatile social media ads company, we’ve delivered successful Pinterest advertising strategies and social campaigns across diverse industries, including healthcare, finance, real estate, retail, education, technology and professional services.",
  },
  {
    question: "How Often Will I Receive Reports On My Campaign Performance?",
    answer:
      "Our social media ads agency provides comprehensive performance reports on a regular schedule – typically weekly or monthly, depending on your preference and campaign volume. These reports include key metrics, trend analysis and strategic recommendations. Beyond scheduled reports, our ad agency’s social media campaign dashboard gives you 24/7 access to real-time performance data. Additionally, your dedicated account manager is always available to review results and answer questions about your paid social media campaigns.",
  },
  {
    question: "Do You Offer Creative Services?",
    answer:
      "Yes. Our social media campaign agency boasts a team of experienced designers, content specialists and videographers who develop platform-optimized creative assets that align with your brand guidelines. We create multiple creative variations for testing to identify top performers and ensure your social media ads stand out in competitive feeds.",
  },
  {
    question: "How Do You Optimize Campaigns For Better Performance?",
    answer:
      "Our process includes A/B testing of audiences, creative elements, ad placements and bidding strategies. We analyze performance data daily to identify improvement opportunities, reallocating budget toward top-performing ad sets while refining or pausing underperforming ones. This data-driven approach ensures our paid ads agency’s services deliver increasingly better results over time.",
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

export function SmaFaq() {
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
