"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Social Media Management FAQ — Figma node 834:38964 (FAQ section
 * 834:40510). 17 verbatim Q&As. Figma renders all 17 expanded;
 * production opens just the first row to keep the section digestible.
 *
 * Three minor "We facilitates / We supports / We monitors" subject-
 * verb agreement typos in the Figma source were corrected in answers
 * 14 / 16 / 17, matching the editorial fix applied to the parent SMM
 * page's `We offers` typo.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Is The Social Media Management Definition In A Business Context?",
    answer:
      "The social media management definition goes beyond posting content on social platforms. It refers to the ongoing process of planning, publishing, monitoring, optimizing and analyzing social activity to support business objectives.",
  },
  {
    question:
      "What Does WellsGroup’s Social Media Marketing And Management Services Include?",
    answer:
      "WellsGroup offers comprehensive social media management solutions that cover everything from content creation and scheduling to audience engagement, paid advertising and social media analytics services. Our data-driven approach to social media management for small businesses ensures your brand maintains a strong, consistent presence across platforms like Facebook, Instagram and LinkedIn.",
  },
  {
    question: "What Social Media Platforms Do You Manage?",
    answer:
      "Our experienced social media team manages all major platforms, including Facebook, Instagram, TikTok, YouTube, LinkedIn, X (formerly Twitter) and Pinterest. We specialize in platform-specific strategies, so our Instagram management services differ from our LinkedIn approach. As a professional social media management company, we understand that each platform requires unique content types, posting schedules and engagement strategies to maximize results for your business.",
  },
  {
    question:
      "How Do Your Social Management Teams Handle Platform‑Specific Strategies?",
    answer:
      "Each platform serves a different purpose and audience behavior. WellsGroup’s social management teams tailor strategies based on how users interact on each network. Instagram marketing focuses on visual storytelling and discovery, while LinkedIn management services prioritize professional credibility and lead generation. This approach ensures your content performs effectively rather than being reused across platforms without optimization.",
  },
  {
    question: "How Do You Handle Social Media Community Management?",
    answer:
      "Our dedicated social media engagement management team monitors all interactions, responds to comments and messages promptly and engages with your audience to build genuine relationships. We foster two-way communication and create a positive community atmosphere around your brand. This enterprise social media management approach helps transform followers into loyal customers and brand advocates.",
  },
  {
    question: "Can You Manage Multiple Social Media Accounts For My Business?",
    answer:
      "Absolutely. WellsGroup’s social media profile management services can be scaled for multiple accounts and locations. This ensures consistent branding, messaging and performance tracking across all platforms.",
  },
  {
    question: "Do You Provide Dedicated Instagram And Facebook Management?",
    answer:
      "Yes. WellsGroup delivers platform-focused Instagram management services and Facebook management built around each network’s strengths. These services work together to help manage social media accounts efficiently and cohesively.",
  },
  {
    question: "How Does WellsGroup Support LinkedIn And B2B Social Media Management?",
    answer:
      "WellsGroup’s LinkedIn management services are designed for brands that want to strengthen authority and connect with decision-makers. Content is structured around thought leadership, company updates and professional engagement.",
  },
  {
    question: "Can You Manage Visual‑Driven Platforms Like Pinterest And YouTube?",
    answer:
      "Yes. WellsGroup supports Pinterest management services and collaborates with YouTube management companies when long-form or video-first strategies are required. Both platforms are managed with performance tracking using the best social media management tools to ensure content aligns with business goals.",
  },
  {
    question: "What Technology Do You Use To Manage Social Media Accounts Effectively?",
    answer:
      "WellsGroup uses AI-powered social media management software to oversee publishing, engagement, reporting and optimization. These tools allow our team to manage social media accounts at scale while maintaining accuracy and consistency.",
  },
  {
    question: "Do You Provide Social Media Analytics Services?",
    answer:
      "Yes. We offer social media analytics services as part of every engagement. Clients receive detailed performance reports that track engagement, reach, conversions and other KPIs to inform ongoing strategy and improvement.",
  },
  {
    question: "What’s Included In WellsGroup’s Social Media Posting Services?",
    answer:
      "WellsGroup’s social media posting services include content ideation, visual asset creation, caption writing, hashtag research and post scheduling. All content is customized to reflect your brand voice and aligned with your overall digital marketing goals.",
  },
  {
    question: "Do You Offer White Label Social Media Management For Business?",
    answer:
      "Yes. Our social media firm partners with agencies and resellers through white label social media marketing and management services. Our team works behind the scenes under your brand name to deliver expert services to your clients.",
  },
  {
    question: "How Involved Will I Be In The Process?",
    answer:
      "Unlike other social media management firms, we facilitate a collaborative process. You’ll have input on goals and branding while our social media engagement management team handles execution, reporting and ongoing optimization.",
  },
  {
    question:
      "What Should Businesses Expect From Professional Social Media Managing Firms?",
    answer:
      "Social media management agencies operate as long-term partners, offering the structure and accountability that many businesses cannot achieve through in-house efforts alone. They provide strategic planning, platform expertise, performance reporting and ongoing optimization.",
  },
  {
    question: "Is Franchise Social Media Management Handled Differently?",
    answer:
      "Yes. Franchise social media management requires a balance between brand consistency and local relevance. We support franchise social media management by maintaining approved brand standards while allowing location-level customization. This structure helps franchises protect their identity while connecting with local audiences across multiple platforms.",
  },
  {
    question: "How Do You Approach Twitter And Real‑Time Social Engagement?",
    answer:
      "Twitter management focuses on timely communication and active participation in relevant conversations. We monitor trends, mentions and industry discussions to help brands stay visible and responsive. This channel works best when paired with real-time engagement and consistent posting, which our team handles as part of a structured management process.",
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

export function SmmManagementFaq() {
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
