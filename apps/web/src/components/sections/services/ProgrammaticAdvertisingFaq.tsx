"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Programmatic Advertising FAQ — Figma node 814:34953 (FAQ section
 * 814:36125). 17 verbatim Q&As. Figma renders all 17 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "Is Programmatic Digital Advertising Suitable For Small Businesses?",
    answer:
      "Yes, programmatic advertising can benefit businesses of all sizes. Its flexibility allows for efficient budget allocation and the ability to target specific audiences ensures even small businesses can reach their desired customer segments effectively.",
  },
  {
    question:
      "How Do I Measure The Success Of Programmatic Advertising Display Campaigns?",
    answer:
      "Key performance indicators (KPIs) for programmatic advertising include impressions, click-through rates (CTR), conversion rates and ROI. Analyzing these metrics provides insights into your campaign performance.",
  },
  {
    question: "Is Programmatic Advertising Secure?",
    answer:
      "Programmatic advertising platforms implement security measures to ensure the safety of ad spend and protect against ad fraud. These measures include verification tools, ad fraud detection algorithms and brand safety protocols to maintain a secure advertising environment.",
  },
  {
    question:
      "Can Programmatic Display Advertising Be Combined With Other Marketing Strategies?",
    answer:
      "Absolutely. Programmatic advertising complements other marketing strategies. The key is to ensure a cohesive and unified brand message across all channels.",
  },
  {
    question: "What Advertising Channels Can Be Managed Programmatically?",
    answer:
      "In addition to programmatic display advertising on websites and apps, other channels like video, audio, native, mobile and digital out-of-home (DOOH) can also leverage DSPs and automation for execution and management at scale.",
  },
  {
    question:
      "Do I Have Specific Control Over Which Sites I Don’t Want My Programmatic Ads To Be Displayed On?",
    answer:
      "Yes, both pre and post-launch. It is not recommended, however. Every strategy should focus on the audience and their online journey. But, in extreme cases, by either branding issues or preferences, we can blacklist any website or app.",
  },
  {
    question: "How Can I Get Started With Digital Programmatic Advertising?",
    answer:
      "WellsGroup Internet Marketing Agency is here to guide you throughout the process. Contact us today to begin your programmatic ads campaign.",
  },
  {
    question:
      "What’s The Difference Between A Programmatic Advertising Strategy And A Traditional Digital Ad Strategy?",
    answer:
      "A programmatic advertising relies on automation, real-time bidding and precise audience segmentation. Traditional strategies often require manual processes and broader targeting, leading to more generalized campaigns and less cost efficiency.",
  },
  {
    question:
      "Which Programmatic Advertising Platform Should I Choose For Multi‑Channel Campaigns?",
    answer:
      "The ideal platform depends on your goals, budget and audience. Leading programmatic advertising platforms like The Trade Desk, Google DV360 and Amazon DSP support various ad formats and allow centralized control of cross-channel targeting, bidding and reporting.",
  },
  {
    question:
      "How Do I Build Effective Programmatic Advertising Strategies From Scratch?",
    answer:
      "Start by defining clear objectives and choosing the right DSP. From there, develop tailored creative, set frequency caps, test audience segments and continuously optimize your campaigns using real-time performance data. A professional programmatic ad agency can help you set this all up.",
  },
  {
    question:
      "What Are Examples Of Specialized Programmatic Advertising Solutions For Niche Industries?",
    answer:
      "Niche industries often require HIPAA-compliant or geo-targeted solutions. Programmatic marketing services for these verticals include data partnerships, curated private marketplaces (PMPs) and custom targeting aligned with strict industry guidelines.",
  },
  {
    question: "How Does AI Programmatic Advertising Improve Campaign Performance?",
    answer:
      "A programmatic agency uses AI-driven systems to automate bid adjustments, optimize creative delivery and predict user behavior with incredible accuracy. This means faster learning cycles, better personalization and reduced wasted spend compared to human-managed campaigns alone.",
  },
  {
    question:
      "What Makes Programmatic Advertising Campaigns Scalable For Local And National Brands?",
    answer:
      "Scalability comes from centralized control and granular targeting. For smaller campaigns, you can use geofencing and local-specific creatives while leveraging broader targeting and frequency management across states or countries for national visibility.",
  },
  {
    question:
      "Is There A Programmatic Advertising Solution For Brands With Strict Brand Guidelines?",
    answer:
      "Yes. A programmatic marketing agency offers a strong approach that includes brand safety tools, creative whitelisting and private exchanges to maintain control over placements and messaging. These options protect brand integrity while delivering efficient results.",
  },
  {
    question:
      "Who Are The Best Programmatic Advertising Firms For Small Businesses?",
    answer:
      "Top-performing firms typically offer flexible pricing, scalable tech stacks and a hands-on team for onboarding and strategy. Look for agencies that specialize in programmatic advertising for small business and can customize solutions based on your size and goals.",
  },
  {
    question: "How Do Programmatic Media Services Support Full‑Funnel Marketing?",
    answer:
      "These solutions can be tailored for awareness, engagement and conversion stages. Display banners, video pre-roll, native placements and retargeting ads all work together to guide prospects from first touch to final conversion.",
  },
  {
    question:
      "What Programmatic Marketing Solutions Work Best For Retargeting High‑Intent Users?",
    answer:
      "The most effective programmatic marketing services segment audiences by behavior and serve personalized creatives. This includes showing cart abandoners exclusive offers or reminding content viewers about related services, maximizing re-engagement.",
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

export function ProgrammaticAdvertisingFaq() {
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
