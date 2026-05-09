"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * YouTube Advertising FAQ — Figma node 811:29925 (FAQ section
 * 811:31247). 15 verbatim Q&As. Figma renders all 15 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Exactly Are Video Advertising Services?",
    answer:
      "Video advertising services refer specifically to running paid promotions on video platforms. These services involve placing ads directly within the site’s ecosystem. The focus is on reaching users who are actively watching video content.",
  },
  {
    question: "How Does a YouTube Video Marketing Agency Help Brands Scale Globally?",
    answer:
      "A YouTube video marketing agency leverages platform-specific tools to optimize content for diverse audiences. These agencies use localized creative assets and performance analytics to ensure each campaign resonates with users across international markets.",
  },
  {
    question: "What Should I Expect From Professional YouTube Ad Services?",
    answer:
      "Professional YouTube ad services involve a complete campaign framework. This includes identifying high-converting audiences, developing compelling scripts, setting performance benchmarks and adapting strategies based on viewer behavior. You’ll receive full-funnel support so every ad dollar contributes to measurable business growth.",
  },
  {
    question:
      "How Are YouTube Ads Services Different From Other Social Media Campaigns?",
    answer:
      "YouTube advertising services capitalize on intent-based user behavior. While other platforms often rely on passive consumption, YouTube viewers actively seek out information, making them more receptive to relevant video content.",
  },
  {
    question:
      "Why Should I Outsource YouTube Ads Management Instead of Doing It Myself?",
    answer:
      "Running ads on your own can be time-consuming and technically complex. Outsourcing YouTube ads management means entrusting your campaigns to certified professionals who understand ad platform algorithms. This expertise results in better performance and less wasted spend.",
  },
  {
    question: "When Should I Hire a YouTube Ad Specialist?",
    answer:
      "A professional becomes essential when scaling campaigns, launching a new product or targeting a niche audience. They know how to interpret platform analytics, adjust creatives based on viewer interaction and deploy budget smartly across multiple ad types.",
  },
  {
    question: "Is YouTube PPC Advertising Cost‑Effective for Small Businesses?",
    answer:
      "Absolutely. YouTube pay per click advertising allows for flexible budgets and precise targeting, which makes it accessible for smaller brands. With the right strategy, even modest budgets can generate brand awareness and traffic.",
  },
  {
    question:
      "How Does a YouTube Advertising Strategy Differ From Other Types of Media Planning?",
    answer:
      "It’s built around viewer intent and behavior rather than reach and frequency. This strategy emphasizes when and why a user engages with content, using signals like search queries, watch history and interaction rates to shape ad delivery and message timing. The result is a more user-first approach that aligns creative with real-time audience interests.",
  },
  {
    question: "What Makes a Marketing Agency YouTube‑Competent?",
    answer:
      "The best agencies combine storytelling expertise with deep platform knowledge. Beyond managing ad placements, professionals know which formats drive conversions, how to structure campaigns for scale and how to evolve content based on real-time feedback loops.",
  },
  {
    question:
      "What Can YouTube Digital Marketing Agency Insights Tell Me About My Audience?",
    answer:
      "These insights go far beyond demographics. A YouTube advertising agency can uncover behavioral patterns. This intelligence allows you to refine creative direction, ad timing and targeting for better campaign results.",
  },
  {
    question: "How Do YouTube Channel Marketing Services Support Long‑Term Growth?",
    answer:
      "These services focus on optimizing the full channel experience. From refining thumbnails to enhancing video metadata, they improve discoverability and viewer loyalty.",
  },
  {
    question: "Is YouTube Paid Advertising Suitable for Non‑Visual Industries?",
    answer:
      "Yes, and often more than expected. Even industries like finance, software or legal services can benefit from visual storytelling through explainers, customer testimonials or animated walkthroughs. Paid advertising allows these sectors to simplify complex messages and build credibility in ways static ads can’t match.",
  },
  {
    question:
      "Can I Combine Video Advertising YouTube Campaigns With Other Platforms?",
    answer:
      "Absolutely. A cross-platform strategy boosts reach and reinforces messaging. A strong campaign can complement Google Search, Display, Instagram or TikTok efforts—creating an omnipresent brand experience.",
  },
  {
    question: "What Type of Content Performs Best for Video Advertising on YouTube?",
    answer:
      "Content that immediately addresses the viewer’s needs or curiosity performs best. Tutorials, behind-the-scenes footage, user-generated testimonials or entertaining storytelling all work, especially when front-loaded with strong hooks and emotional appeal.",
  },
  {
    question: "How Can a YouTube Ads Specialist Maximize Return on Ad Spend?",
    answer:
      "A skilled specialist will engineer performance. They track granular metrics like view-through rate and cost-per-conversion, run continuous A/B tests across formats and audiences and fine-tune bids in real time. This combination of technical skill and creative oversight ensures that your campaigns remain cost-efficient while steadily improving over time.",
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

export function YoutubeAdvertisingFaq() {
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
