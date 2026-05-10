"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

import type { ReactNode } from "react";

/**
 * LinkedIn Advertising FAQ — Figma node 848:27405 (FAQ section
 * 848:28655). 17 verbatim Q&As. Figma renders all 17 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - A3 says `cost per conversion (CPC)` — `CPC` is normally the
 *    abbreviation for Cost Per Click; preserved verbatim.
 *  - Q9 has a subject-verb mismatch
 *    `How Does LinkedIn Ads Management Services Differ…`.
 */

type FaqRow = {
  question: string;
  answer: ReactNode;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Types Of LinkedIn Ads Are Available?",
    answer: (
      <>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          LinkedIn supports several ad formats to suit different campaign
          goals. The main types include:
        </p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Sponsored Content: Native ads that appear in users’ feeds, available as single images, carousels or video"
            }
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Sponsored Messaging (InMail): Ads sent directly to LinkedIn users’ inboxes for personalized outreach"
            }
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Text Ads: Simple pay-per-click (PPC) ads that appear in the sidebar
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Dynamic Ads: Personalized ads that dynamically adjust based on
            user data
          </li>
          <li className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Video Ads: Rich media ads designed to increase engagement and
            brand recall
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "How Much Does LinkedIn Advertising Cost?",
    answer:
      "The cost of LinkedIn ads varies based on several factors, including ad type, targeting options, competition and bidding strategy. LinkedIn generally has higher cost per click (CPC) than other platforms, as it focuses on reaching a professional audience. However, LinkedIn’s targeting capabilities make it highly cost-effective for B2B and professional-focused campaigns. Reach out to our LinkedIn ads agency to get a detailed quote.",
  },
  {
    question: "What Metrics Are Used To Measure LinkedIn Ad Performance?",
    answer:
      "Common performance metrics include impressions, clicks, click-through rate (CTR), cost per click (CPC), conversions and cost per conversion (CPC). For video ads, the completion rate is also relevant. LinkedIn’s Campaign Manager provides real-time analytics to help track these metrics and optimize ad performance.",
  },
  {
    question: "What Is The Typical Timeline For Seeing Results?",
    answer:
      "The timeline varies based on your specific goals, budget and target audience. Typically, you can expect to see metrics such as engagement rates and clicks shortly after launch. However, it may take a few weeks of campaign optimization to see meaningful results for goals like lead generation or conversions. LinkedIn is particularly effective for long-term branding and nurturing leads through the buyer’s journey.",
  },
  {
    question: "Can WellsGroup Help With Organic LinkedIn Marketing As Well?",
    answer:
      "Yes. Our LinkedIn advertising company offers content writing and organic social media marketing solutions to complement your advertising strategy. Contact our LinkedIn advertising agency today to find out how we can help you build a strong brand presence on LinkedIn and foster long-term connections.",
  },
  {
    question: "How Does Audience Segmentation Work On LinkedIn?",
    answer:
      "Audience segmentation allows businesses to define particular buyer personas. With the right LinkedIn ads strategy, you can separate prospects by company size, industry focus, job title and even seniority level. This level of precision helps align ads with audience intent, reducing wasted ad spend and boosting overall efficiency.",
  },
  {
    question: "What Is The Role Of Content In A Successful Campaign?",
    answer:
      "Content serves as the core of any effective LinkedIn ad strategy. Strong ad copy and compelling visuals must be tailored to the professional mindset of LinkedIn users. Unlike other platforms, informative and educational posts perform better than overly promotional messages. Providing value-driven insights positions your brand as trustworthy.",
  },
  {
    question: "Why Are LinkedIn Paid Ads Considered High‑Value?",
    answer:
      "While the cost may be higher than other social platforms, paid ads often yield a stronger return on investment. They target a network of professionals who are decision-makers, buyers or industry specialists, making the traffic more qualified and conversion-ready.",
  },
  {
    question:
      "How Does LinkedIn Ads Management Services Differ From Other Social Platforms?",
    answer:
      "When using LinkedIn for advertising, the intent and context differ significantly from networks like Facebook or Instagram. LinkedIn users are typically focused on career growth, business opportunities and industry knowledge, which makes them more receptive to B2B messaging and thought leadership content.",
  },
  {
    question: "What Makes A Successful LinkedIn Ad Campaign?",
    answer:
      "A strong campaign relies on clear goals and continuous optimization. Successful campaigns integrate multiple ad formats, include remarketing strategies and align with a well-defined buyer journey to guide prospects toward conversion.",
  },
  {
    question: "Is It Effective To Advertise On LinkedIn For Small Businesses?",
    answer:
      "Yes, small businesses that advertise on LinkedIn can still achieve significant results. With proper targeting and a clear content plan, even companies with modest budgets can generate valuable leads.",
  },
  {
    question:
      "What Is The Biggest Advantage That Advertising On LinkedIn Offers?",
    answer:
      "One of the most powerful aspects of advertising on LinkedIn is its ability to reach decision-makers directly. Rather than casting a wide net, businesses can interact with individuals who have real influence over purchasing decisions or partnerships.",
  },
  {
    question: "How Important Is LinkedIn Campaign Management?",
    answer:
      "Ongoing LinkedIn ad management is essential because the platform’s algorithm and audience behaviors shift over time. Continuous monitoring ensures that ad budgets are allocated efficiently, bids remain competitive and campaign messaging stays relevant.",
  },
  {
    question: "How Do LinkedIn Marketing Ads Support Brand Growth?",
    answer:
      "Well-executed ads help brands build credibility in their industries. They can showcase case studies, share thought leadership or promote events highlighting expertise. This approach generates leads and positions the business as a trusted authority.",
  },
  {
    question: "How Does LinkedIn Ads Management Improve ROI?",
    answer:
      "Professional ad management aligns campaigns with business goals while reducing unnecessary ad spend. Businesses can achieve higher engagement and conversions with every dollar spent by analyzing performance data and adjusting targeting, bidding and creative assets.",
  },
  {
    question:
      "Why Is LinkedIn Ad Management Important For Long‑Term Success?",
    answer:
      "Effective management ensures campaigns remain optimized over time. It involves testing ad variations, refining audience segments and updating creatives to match current trends. Without ongoing oversight, campaigns can quickly lose relevance and impact.",
  },
  {
    question: "What Does LinkedIn Advertising Management Include?",
    answer:
      "Comprehensive LinkedIn advertising management covers every stage of the campaign lifecycle. This includes initial strategy development, audience targeting, ad creation, A/B testing, real-time monitoring and performance reporting. Businesses that invest in proper management benefit from consistent results and scalable growth.",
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

export function LinkedInAdsFaq() {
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
