"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Shopify SEO FAQ — Figma node 880:55738 (FAQ section 880:56902).
 * 8 verbatim Q&As. Figma renders all 8 expanded; production opens
 * just the first row to keep the section digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 8 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 *  - Q5 contains U+2019 in `Store’s`.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Makes WellsGroup One Of The Best Shopify SEO Services Providers",
    answer:
      "WellsGroup combines technical expertise, platform-specific knowledge and proven digital marketing strategies to offer some of the best Shopify SEO services in the industry. We tailor every campaign to your business goals, ensuring measurable growth in traffic and conversions.",
  },
  {
    question: "Can WellsGroup Help With Shopify SEO Migration",
    answer:
      "Absolutely. Our Shopify SEO migration service ensures your SEO rankings are preserved when moving from another platform to Shopify. We manage redirects, metadata, link structures and indexing to prevent traffic loss during migration.",
  },
  {
    question: "How Comprehensive Is Your Shopify SEO Audit Process",
    answer:
      "We examine your online store’s technical performance, content quality, user experience and competitive positioning. This comprehensive Shopify SEO audit allows us to identify specific improvement opportunities and form the foundation for strategic optimization planning.",
  },
  {
    question: "Do You Provide Ongoing Support After Initial Shopify SEO Implementation",
    answer:
      "Yes. We provide continuous optimization support, including monthly performance monitoring and strategy adjustments. eCommerce and Shopify SEO require ongoing attention to maintain and improve rankings. Our ongoing support ensures your online store adapts to algorithm changes and capitalizes on emerging optimization opportunities.",
  },
  {
    question: "Will SEO Help Improve My Shopify Store’s Sales",
    answer:
      "Yes. Results-driven SEO services for Shopify stores drive qualified organic traffic, improve user experience and increase conversions. By making your store more visible and accessible to shoppers, WellsGroup’s SEO strategies directly support your sales goals.",
  },
  {
    question: "How Long Does It Take To See SEO Results On Shopify",
    answer:
      "SEO is a long-term investment. As your Shopify SEO campaign matures, you can expect to see more substantial gains over time.",
  },
  {
    question: "What Are The Risks Of Not Investing In SEO Services For Shopify",
    answer:
      "Without proper Shopify technical SEO and ongoing optimization, your online store may struggle with low visibility, poor rankings, slow site speed and high bounce rates. All of which can lead to lost traffic and revenue opportunities.",
  },
  {
    question:
      "Can WellsGroup Help If My Shopify Store Has Been Penalized By Google",
    answer:
      "Absolutely. Our SEO Shopify experts can perform a penalty audit to identify issues such as unnatural links or duplicate content and develop a recovery plan to help your store regain rankings and trust.",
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

export function ShopifySeoFaq() {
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
