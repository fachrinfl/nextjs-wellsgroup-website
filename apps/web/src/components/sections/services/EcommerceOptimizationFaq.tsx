"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * eCommerce Optimization FAQ — Figma node 880:52031 (FAQ section
 * 880:53195). 11 verbatim Q&As. Figma renders all 11 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 11 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Do eCommerce Conversion Rate Optimization Services Involve",
    answer:
      "eCommerce conversion optimization services include analyzing user behavior, testing page elements, refining checkout processes and improving site design to turn more visitors into paying customers. Through A/B testing, heatmaps and session recordings, businesses can pinpoint where shoppers abandon the process.",
  },
  {
    question: "How Important Is Product Content Optimization For Sales",
    answer:
      "Product content optimization is crucial for eCommerce success, directly influencing purchase decisions. Well-optimized product content gives customers the information they need to make confident buying decisions. This includes compelling product descriptions, high-quality images, detailed specifications, customer reviews and clear pricing information.",
  },
  {
    question: "What Should I Look For In An eCommerce Consulting Company",
    answer:
      "When choosing an eCommerce consulting firm, look for proven experience in your industry, a track record of measurable results, comprehensive service offerings and transparent communication. The best consultants provide data-driven strategies, ongoing support and expertise in both technical e-commerce website optimization and marketing growth tactics.",
  },
  {
    question: "What Are The Key Components Of eCommerce Growth Services",
    answer:
      "eCommerce growth services typically include conversion rate optimization, search engine optimization (SEO), paid advertising management, email marketing automation, social media marketing, content marketing, analytics and reporting, customer retention strategies and market expansion planning. These services work together to drive sustainable, long-term growth.",
  },
  {
    question: "How Do You Measure The Success Of An eCommerce Growth Service",
    answer:
      "Success is measured through key performance indicators such as revenue growth, conversion rate improvements, increased organic traffic, higher customer lifetime value, improved return on ad spend (ROAS), reduced customer acquisition costs and enhanced market share. Our eCommerce consulting agency conducts regular campaign monitoring and analysis to ensure strategies remain effective and profitable.",
  },
  {
    question: "How Does eCommerce Performance Optimization Impact My Bottom Line",
    answer:
      "eCommerce performance optimization directly impacts revenue by reducing bounce rates, increasing page views, improving conversion rates, and enhancing customer satisfaction. Even small improvements in site speed or user experience can lead to significant revenue increases, as customers are more likely to complete purchases on fast, well-functioning websites.",
  },
  {
    question: "How Important Is Mobile Optimization In eCommerce Website Design",
    answer:
      "Mobile-optimized eCommerce website designs ensure fast loading times, easy navigation, simplified checkout processes and thumb-friendly interface elements that provide seamless shopping experiences across all devices. A simplified checkout process reduces friction and cart abandonment, helping drive higher customer conversion rates.",
  },
  {
    question: "How Effective Is PPC For eCommerce Business",
    answer:
      "When properly managed, PPC for eCommerce delivers a strong return on ad spend (ROAS) and can drive measurable growth. It allows for precise targeting based on user intent, demographics, location and browsing behavior. This ensures ads reach shoppers who are most likely to convert.",
  },
  {
    question: "What Should I Expect From Professional eCommerce PPC Services",
    answer:
      "With professional eCommerce PPC services, you can expect precise targeting, data-driven ad creation and ongoing optimization. WellsGroup’s PPC experts monitor performance, adjust bids and budgets and refine targeting to maximize sales and return on ad spend. Our eCommerce growth agency also provides detailed campaign reports showing key metrics such as clicks, conversions and revenue impact.",
  },
  {
    question: "Why Should I Invest In eCommerce SEO Service",
    answer:
      "Investing in eCommerce SEO services helps your store attract more qualified traffic by improving your search rankings. Unlike paid ads, SEO drives consistent, long-term visibility without ongoing ad costs. Optimizing product pages, site structure and content ensures your store appears when shoppers search for your products. Strong eCommerce SEO also builds trust and improves user experience, leading to higher conversions and greater revenue over time.",
  },
  {
    question: "How Do eCommerce Marketing Solutions Help Grow My Online Store",
    answer:
      "Data-driven eCommerce digital marketing services help you reach the right audience, improve brand awareness and drive qualified traffic to your website. By optimizing the entire customer journey from awareness to purchase, you can achieve higher conversion rates, repeat business and long-term growth.",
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

export function EcommerceOptimizationFaq() {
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
