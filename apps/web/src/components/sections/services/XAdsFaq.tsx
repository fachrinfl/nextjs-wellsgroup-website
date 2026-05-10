"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Twitter (X) Advertising FAQ — Figma node 865:36862 (FAQ section
 * 865:38083). 15 verbatim Q&As. Figma renders all 15 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 15 questions end with `?` — every question is a
 *    Title-Case statement-shaped string. Sibling LI/FB pages add the
 *    `?`; this page does not. Preserved verbatim.
 *  - A7 contains a glued em-dash (`goals—whether`) with no spaces.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Defines The Best Twitter Marketing Approach For Brands Today",
    answer:
      "The most effective strategy combines creativity with analytics. Brands should focus on creating authentic conversations, leveraging trending topics and balancing organic engagement with paid promotion. Success also depends on continuous monitoring of engagement metrics and refining content strategies to align with audience behavior.",
  },
  {
    question:
      "How Does Twitter Media Marketing Differ From Traditional Advertising",
    answer:
      "Twitter media advertising emphasizes real-time conversations and trending content rather than static campaigns. It relies on engaging users with multimedia formats to spark immediate interaction.",
  },
  {
    question: "Why Should Businesses Work With A Twitter Advertising Company",
    answer:
      "A Twitter advertising company provides expertise in audience targeting, ad creative and bid optimization. These agencies help brands avoid wasted spend by focusing campaigns on high-intent users. They also offer reporting insights that connect ad performance directly to business goals, making it easier to justify ad spend.",
  },
  {
    question: "What Is Included In A Twitter Account Management Service",
    answer:
      "Twitter account management goes beyond posting tweets. It often covers scheduling content, monitoring brand mentions, engaging with followers, responding to inquiries and curating content calendars. Professional management ensures your account stays consistent and aligned with your brand’s voice.",
  },
  {
    question:
      "How Effective Is Twitter For Social Media Marketing Compared To Other Platforms",
    answer:
      "Twitter excels in driving real-time engagement and brand visibility. While platforms like Instagram focus heavily on visuals, Twitter thrives on immediacy, trending conversations and concise messaging. It is particularly effective for customer service and amplifying brand news.",
  },
  {
    question: "What Makes A Good Twitter Management Agency",
    answer:
      "A reliable agency prioritizes strategy. They focus on brand alignment, ensure your campaigns are regularly optimized and actively track conversations that impact your industry.",
  },
  {
    question: "What Are Examples Of Effective Twitter Marketing Solutions",
    answer:
      "Twitter marketing solutions can include promoted tweets, influencer collaborations, automated scheduling tools, custom analytics dashboards and hashtag campaigns. Effective services are tailored to business goals—whether that’s increasing followers, driving clicks or boosting brand awareness.",
  },
  {
    question: "How Should A Twitter Marketing Campaign Be Structured",
    answer:
      "An effective campaign begins with defining goals such as lead generation or brand visibility. Next, it identifies target audiences and selects the right ad formats. Campaigns should include a mix of organic engagement, scheduled posts and paid ads. Tracking metrics such as click-through rate (CTR) and engagement is essential for optimization.",
  },
  {
    question: "What Are The Benefits Of Twitter Marketing For Business Growth",
    answer:
      "Twitter helps companies reach highly engaged audiences, build trust through real-time conversations and establish brand authority. Businesses can showcase thought leadership, connect with customers and leverage retargeting ads to re-engage potential buyers who previously interacted with their brand.",
  },
  {
    question: "How Does Twitter Business Marketing Support Brand Credibility",
    answer:
      "Twitter enables brands to engage in trending conversations, offer prompt customer support and showcase company milestones. This visibility fosters trust, demonstrating to audiences that the business is responsive and relevant within its industry.",
  },
  {
    question: "What Does A Twitter Management Company Typically Provide",
    answer:
      "A management company provides end-to-end services, including strategy development, content scheduling, community engagement and analytics reporting. They help businesses maintain an active presence while optimizing campaigns for growth, freeing internal teams to focus on other priorities.",
  },
  {
    question: "What Are The Key Benefits Of Twitter Growth Services",
    answer:
      "Twitter services focus on expanding a brand’s audience through targeted strategies, including hashtag optimization, influencer outreach and follower engagement campaigns. These services help businesses build a community of high-quality followers who are more likely to convert into customers.",
  },
  {
    question: "How Do Twitter Advertising Solutions Improve ROI",
    answer:
      "Twitter advertising solutions enhance ROI by utilizing advanced targeting, custom audience segmentation and performance tracking. These solutions prioritize ad spend efficiency by ensuring messages reach users most likely to engage. Continuous A/B testing further refines campaigns for higher returns.",
  },
  {
    question: "What Are Twitter Promotion Services And How Do They Work",
    answer:
      "Twitter promotion services amplify brand messages through paid visibility. They can include promoted tweets, hashtag promotions and sponsored trends. These services work by positioning your content in front of a broader audience.",
  },
  {
    question:
      "Why Is Twitter Social Media Marketing Important For Customer Engagement",
    answer:
      "Twitter social media marketing enables brands to interact directly with customers and provide support in real-time. This level of engagement fosters loyalty and strengthens brand relationships. Customers who feel heard on social platforms are more likely to advocate for a brand.",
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

export function XAdsFaq() {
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
