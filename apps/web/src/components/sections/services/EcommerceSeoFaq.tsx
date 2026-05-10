"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * eCommerce SEO FAQ — Figma node 877:35305 (FAQ section 877:36508).
 * 8 verbatim Q&As. Figma renders all 8 expanded; production opens
 * just the first row to keep the section digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 8 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 *  - Q4 contains U+2011 in `One‑Time`.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Platforms Do You Support With Your eCommerce SEO Marketing Services",
    answer:
      "Our eCommerce search engine optimization agency supports various platforms, including Shopify, WooCommerce, BigCommerce, Magento and custom-built eCommerce sites. We have the tools and experience to optimize any platform, regardless of complexity.",
  },
  {
    question: "How Do Your SEO Services For eCommerce Sites Work",
    answer:
      "To provide you with the best eCommerce SEO services, we start with a comprehensive site audit, keyword research and competitor analysis. We then develop a tailored strategy that includes on-page optimization, technical fixes and content development. Our goal as your e-commerce SEO agency is to improve rankings and drive qualified traffic and conversions.",
  },
  {
    question: "What Makes WellsGroup A Trusted eCommerce SEO Consultancy Firm",
    answer:
      "WellsGroup is a results-driven eCommerce SEO agency with years of experience helping online retailers achieve long-term growth. We focus on practical strategies aligned with the latest search engine algorithms to deliver consistent performance improvements.",
  },
  {
    question:
      "Do You Provide One‑Time Optimization Or Ongoing SEO Services For eCommerce Sites",
    answer:
      "We offer both. As a flexible SEO ecommerce consultant, WellsGroup provides one-time optimization and full-service, ongoing eCommerce SEO marketing services. Most clients choose long-term campaigns to drive sustainable organic traffic and revenue growth.",
  },
  {
    question:
      "How Long Does It Take To See Results From SEO Services For eCommerce Websites",
    answer:
      "The timeline varies depending on competition, site health and goals. Our SEO eCommerce agency provides you with regular reports and updates so you stay on top of your campaign progress.",
  },
  {
    question: "Can You Help With SEO For Larger Product Catalogs",
    answer:
      "Absolutely. Thrive offers scalable SEO services for eCommerce. We ensure every product contributes to your store’s search visibility while maintaining fast load times and a user-friendly structure. Whether you’re using Shopify, WooCommerce, Magento or a custom platform, WellsGroup’s ecommerce SEO consultants deliver efficient, high-impact solutions designed to drive traffic and increase conversions across your full inventory.",
  },
  {
    question:
      "What Makes WellsGroup The Best eCommerce SEO Agency For My Online Store",
    answer:
      "WellsGroup combines deep technical expertise with proven results across thousands of eCommerce businesses. Our comprehensive approach includes detailed product page optimization, technical SEO audits, conversion-focused content strategies and advanced link building techniques specifically designed for online retailers.",
  },
  {
    question: "How Do I Get Started With eCommerce Optimization",
    answer:
      "Getting started is easy. Contact our eCommerce SEO marketing agency for a free proposal. We’ll assess your website, identify opportunities and build a custom strategy to meet your goals. Partner with the best eCommerce SEO agency and start driving better results today.",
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

export function EcommerceSeoFaq() {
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
