"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Lead Generation FAQ — Figma node 814:37561 (FAQ section 814:38728).
 * 10 verbatim Q&As. Figma renders all 10 expanded; production opens
 * just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "How Do WellsGroup’s Lead Gen Services Differ From Other Providers?",
    answer:
      "Unlike other marketing companies, our lead generation agency takes a comprehensive, results-oriented approach. We focus on quality over quantity, ensuring each lead has genuine conversion potential. Our experienced team leverages advanced analytics, personalized outreach strategies and continuous optimization to maximize ROI. More importantly, we’re transparent about our processes and provide detailed reports so you can see exactly where your investment goes.",
  },
  {
    question:
      "How Long Does It Take To See Results With Your Lead Generation Solutions?",
    answer:
      "The timeline of results depends on factors such as your industry, competition level, current market position and the specific strategies implemented. Our lead generation marketing agency prioritizes building sustainable pipelines that deliver consistent results over quick but temporary gains.",
  },
  {
    question: "What Industries Do You Specialize In?",
    answer:
      "WellsGroup works with clients across numerous industries, including technology, healthcare, financial services, manufacturing, education and professional services. Our lead generation for IT services is especially strong, as we have a deep understanding of technology purchase decisions. Whether you’re a startup or an established enterprise, we tailor our approach to your specific industry dynamics.",
  },
  {
    question:
      "How Do You Measure The Success Of Commercial Lead Generation Services?",
    answer:
      "We track multiple metrics to evaluate campaign performance, including lead volume, lead quality, conversion rates, cost per lead, return on investment and customer acquisition cost. Our lead generation digital marketing agency gives you access to monthly campaign reports and a 24/7 dashboard for complete visibility into all aspects of your campaign.",
  },
  {
    question: "Do You Offer B2B Lead Generation Services?",
    answer:
      "Yes, we specialize in B2B marketing. As a dedicated B2B lead generation and marketing agency, we understand the complexities of business purchasing decisions and longer sales cycles. Our strategies focus on positioning your company as an industry authority, targeting decision-makers and nurturing relationships throughout extended consideration periods. Our lead generation marketing company develops custom content and approaches specifically designed for professional audiences and business purchasing committees.",
  },
  {
    question: "What Platforms Does Your Lead Management Company Use?",
    answer:
      "We utilize a robust technology stack that includes customer relationship management (CRM) systems, marketing automation platforms, data enrichment tools, analytics software and AI-powered insights. Our sales lead generation company continuously evaluates new technologies to ensure we’re using the most effective tools available for generating and nurturing leads.",
  },
  {
    question: "What Types Of Content Do You Create For Lead Generation?",
    answer:
      "Our outbound lead generation agency develops various content types, including blog posts, whitepapers, case studies and videos. Content is strategically designed to address specific pain points and questions at each stage of the buyer’s journey. Our lead gen services include not only content creation but also distribution strategies to ensure maximum visibility among your target audience.",
  },
  {
    question: "Can You Describe Your LinkedIn Lead Generation Services In Detail?",
    answer:
      "Our LinkedIn lead generation services leverage the platform’s unique professional targeting capabilities. We build optimized company and personal profiles, create engaging content specific to LinkedIn’s environment and implement strategic connection and engagement workflows. Our specialists use advanced search filters to identify ideal prospects, engage through personalized messages, participate in relevant groups and share thought leadership content. This approach builds your professional network while generating qualified leads interested in your offerings.",
  },
  {
    question: "Do You Provide Landing Page Optimization?",
    answer:
      "Yes. Our lead generation services company creates high-converting landing pages with persuasive copy, clear CTAs and user-friendly design to guide visitors toward taking the desired action. A/B testing is also conducted to refine your landing page and ensure optimal results.",
  },
  {
    question: "What Are Your Lead Tracking Strategies?",
    answer:
      "WellsGroup uses lead tracking software, such as Google Analytics and Salesforce, to capture leads from all sources. These tools help us monitor lead activity, nurture leads with targeted campaigns and measure campaign ROI. We also utilize call-tracking software to track offline conversions from phone calls and attribute them to specific campaigns, which helps us better identify profitable lead sources.",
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

export function LeadGenerationFaq() {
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
