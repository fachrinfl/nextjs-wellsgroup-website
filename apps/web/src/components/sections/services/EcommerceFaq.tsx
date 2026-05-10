"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * eCommerce Marketing FAQ — Figma node 877:33281 (FAQ section
 * 877:34484). 11 verbatim Q&As. Figma renders all 11 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 11 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 *  - Q4 wraps onto 2 lines via explicit line-break (`Marketplace
 *    Optimization (Amazon, ` / `Target Plus, Etc.)`).
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "How Can A Digital Agency For eCommerce Help My Online Business Grow",
    answer:
      "A reputable eCommerce digital marketing agency like WellsGroup can significantly accelerate your online business growth by implementing targeted marketing strategies, optimizing your digital storefront, increasing visibility in search engines and creating data-driven campaigns that convert browsers into buyers. Our digital marketing and eCommerce expertise allows us to identify untapped opportunities and address pain points in your sales funnel.",
  },
  {
    question: "Is WellsGroup A Good Fit For Small Businesses",
    answer:
      "Absolutely. Whether you’re a startup or scaling up, WellsGroup offers a flexible eCommerce marketing solution that grows with your business. We develop strategies tailored to your goals and budget.",
  },
  {
    question: "How Long Does It Take To See Results From eCommerce Online Marketing",
    answer:
      "The timeline varies depending on your starting point, competition and chosen strategies. Some tactics, such as PPC marketing for eCommerce business, can drive immediate traffic, while SEO and content marketing typically show significant results within 3-6 months. Our eCommerce digital marketing company provides regular reporting to track progress and make data-driven adjustments.",
  },
  {
    question:
      "Can WellsGroup Help With Marketplace Optimization (Amazon, \nTarget Plus, Etc.)",
    answer:
      "Definitely. Our eCommerce agency’s services include comprehensive marketplace optimization for platforms like Amazon, Walmart, Target Plus and others. We help optimize product listings, improve search rankings within marketplaces, manage advertising campaigns and develop strategies to increase your visibility and sales across all relevant platforms.",
  },
  {
    question: "Do You Offer eCommerce SEO Services",
    answer:
      "Yes. Our eCommerce search marketing agency provides comprehensive SEO services for online stores. These include product page optimization, technical site improvements, content creation and link building. These services are designed to improve organic visibility for keywords that drive qualified traffic.",
  },
  {
    question:
      "How Do You Measure The Success Of Your eCommerce Digital Marketing Strategy",
    answer:
      "We track success through various key performance indicators, including traffic growth, conversion rates, average order value, customer acquisition cost, return on ad spend and overall revenue increase. Our marketing agency’s eCommerce specialists provide transparent reports with actionable insights so you can clearly see your campaign performance.",
  },
  {
    question: "What eCommerce Platforms Do You Have Experience With",
    answer:
      "Our eCommerce marketing company has extensive experience with all major eCommerce platforms, including Shopify, WooCommerce, Magento, BigCommerce, Salesforce Commerce Cloud and custom-built solutions. This versatility allows us to implement effective strategies regardless of your technical infrastructure.",
  },
  {
    question: "How Often Will I Receive Campaign Reports",
    answer:
      "WellsGroup provides comprehensive monthly reports detailing performance metrics, campaign insights and strategic recommendations. Our eCommerce digital agency also provides access to real-time dashboards for continuous monitoring and schedules regular strategy calls to discuss results and refinements to your campaign.",
  },
  {
    question: "Can You Help With eCommerce PPC",
    answer:
      "Yes. Depending on your project scope, our eCommerce ads agency can manage your search engine marketing, display ads, shopping campaigns, remarketing and paid social media advertising. Our approach includes comprehensive keyword research, compelling ad creation, landing page optimization, bid management and continuous performance analysis.",
  },
  {
    question: "Can You Integrate My Offline And Online Marketing Efforts",
    answer:
      "Absolutely. Our eCommerce marketing solution framework includes omnichannel strategies that bridge the gap between online and offline experiences. We help businesses create cohesive brand messaging across all touchpoints, implement strategies like QR codes, in-store digital experiences and location-based marketing to create seamless customer journeys that boost overall sales.",
  },
  {
    question: "How Do You Handle Content Creation For eCommerce Sites",
    answer:
      "Our eCommerce marketing firm develops strategic content plans, including product descriptions, category pages, buying guides, blog posts and video content that engage customers throughout their buying journey. We follow eCommerce SEO best practices to produce SEO-friendly content that ranks well and converts effectively.",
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

export function EcommerceFaq() {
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
