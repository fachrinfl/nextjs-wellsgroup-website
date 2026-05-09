"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * AI SEO FAQ — Figma node 720:17561 (FAQ section).
 *
 * 16 verbatim Q&As. Figma renders all 16 expanded; production opens
 * just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "How To Prepare For Artificial Intelligence Search",
    answer:
      "Generative searches are quickly evolving. To gain visibility in AI-powered search results like Google AI Overviews and AI Mode, it's important to adopt generative engine optimization services now and take active steps to produce relevant, informative and authoritative content that specifically addresses your target audience's information needs.",
  },
  {
    question: "How Do I Access Google AI Mode?",
    answer:
      "Google AI Mode is available in over 200 countries and territories, including the U.S., India and the UK. To access it, sign in to your Google account and perform a search on Google.com. If AI Mode is available in your region and account, you'll see it appear as another tab in the search results, alongside options like \"Images,\" \"Videos\" and \"News.\"",
  },
  {
    question: "Will AI Overviews Cause a Drop in Traffic for Organic Listings?",
    answer:
      "AI Overviews and generative artificial intelligence responses provide answers directly to search queries. This means users will likely get the information they need without needing to click through a website. A Search Engine Land study predicts an 18% to 64% decline in organic clicks due to generative search.",
  },
  {
    question: "What Does the GEO Process Involve?",
    answer:
      "WellsGroup's generative engine optimization process includes SEO and content analysis, keyword research, technical SEO, review management and continuous performance monitoring and adjustment.",
  },
  {
    question: "Is GEO Suitable for All Types of Businesses?",
    answer:
      "Generative engine optimization services can benefit most businesses, including but not limited to healthcare, marketing, eCommerce and technology.",
  },
  {
    question: "Do I Need Technical Expertise to Implement GEO?",
    answer:
      "While some technical understanding is helpful, our team handles the complex aspects of GEO. We work closely with you to ensure smooth implementation and provide guidance throughout the process.",
  },
  {
    question: "Is GEO a One-Time Service or an Ongoing Process?",
    answer:
      "Like SEO, GEO is an ongoing process. While initial optimizations can provide significant improvements, continuous monitoring and optimization are essential to maintaining and enhancing generative search performance.",
  },
  {
    question: "Can GEO Replace Traditional SEO?",
    answer:
      "GEO complements rather than replaces traditional SEO. For best results, we recommend a comprehensive strategy that includes both approaches.",
  },
  {
    question: "What Makes WellsGroup's GEO Services Stand Out?",
    answer:
      "As Google moves forward with its AI-centric search vision, WellsGroup remains at the forefront of leveraging technologies to ensure our clients benefit from the most advanced and effective white-hat marketing techniques available.",
  },
  {
    question: "How Do I Get Started With GEO?",
    answer:
      "Contact WellsGroup Internet Marketing Agency today to schedule an initial consultation with our GEO experts. You may fill out the contact form, send us an email or call.",
  },
  {
    question: "What Is AI SEO Optimization and Why Do I Need It?",
    answer:
      "AI SEO optimization is the process of optimizing your content and website to appear in AI-generated search results across platforms such as Google AI Mode, AI Overviews, ChatGPT and Gemini Search. With 65% of searches now triggering AI Overviews and 800+ million people using ChatGPT, traditional SEO alone is not enough to maintain visibility. This is where strategies like Google AI Overviews optimization come into play, ensuring your content gets surfaced in these new AI-driven summaries.",
  },
  {
    question:
      "Why Is AI Overviews Visibility Important Even If I Rank Highly in Google Search?",
    answer:
      "Even if your site ranks No. 1 in traditional search, it may be pushed below Google's AI Overviews, which now appear in more than 65% of searches. These overviews summarize top content to answer user questions immediately. Without a proper AI overviews SEO strategy, your site might be left out entirely.",
  },
  {
    question: "Is AI Search SEO Different From Traditional SEO?",
    answer:
      "Yes. AI search SEO is a more advanced form of optimization focused on how LLMs interpret user intent. Rather than keyword matching, LLM and Google AI Overview optimization emphasize structured data, natural language and topical authority. WellsGroup specializes in this approach, ensuring your content is discoverable across AI platforms.",
  },
  {
    question: "Does WellsGroup Support Multi-Platform LLM Optimization?",
    answer:
      "Absolutely. We offer comprehensive LLM optimization across Perplexity, Claude, Microsoft Copilot and other emerging AI platforms. We conduct extensive research and stay on top of emerging trends and platforms to ensure your brand appears across the AI ecosystem.",
  },
  {
    question: "Why Is AI Visibility More Important Than Traffic Now?",
    answer:
      "Because AI-generated answers often eliminate the need for users to click through to a website, AI visibility has replaced traffic as the more relevant metric. Our AI SEO agency helps you shift your focus from just ranking to being referenced directly in AI responses, driving conversions even in a zero-click world.",
  },
  {
    question:
      "How Do I Know If My Target Market Is Using AI to Find Businesses?",
    answer:
      "More than ever, consumers are using AI tools such as ChatGPT, Google AI Mode and Gemini Search to find businesses, reviews and product comparisons. WellsGroup helps you identify where your traffic is coming from and how to improve AI visibility through strategies like AI Overviews SEO, so you can reach users across every AI-driven channel.",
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

export function AiSeoFaq() {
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
    <section className="bg-[#f6f4f1] flex flex-col items-center p-[80px] relative shrink-0 w-full">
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
