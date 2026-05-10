"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Shopify Web Design FAQ — Figma node 898:37563 (FAQ section
 * 898:38727). 16 verbatim Q&As. Figma renders all 16 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 16 questions end with `?`.
 *  - U+2011 in Q9 (`Long‑Term`), Q13 (`Mobile‑First`), Q14 (`In‑House`).
 *  - A13 contains a glued em-dash (`devices—especially`) with no
 *    surrounding spaces.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is Shopify, And Why Is It Popular For eCommerce",
    answer:
      "Shopify is a leading eCommerce platform that allows businesses to easily create and manage online stores. It offers scalability, a wide range of themes, secure payment gateways and app integrations, making it ideal for startups and large enterprises.",
  },
  {
    question: "Why Should I Hire A Professional To Design My Shopify Store",
    answer:
      "A professionally designed Shopify store builds trust, enhances user experience and improves conversions. Designers understand how to create intuitive layouts and incorporate calls to action that guide customers through the sales funnel.",
  },
  {
    question: "How Does A Shopify Web Agency Differ From A Freelancer",
    answer:
      "A Shopify web agency typically offers a full suite of services, including design, development, marketing and support. This ensures a more structured workflow and broader expertise than a single freelancer can usually provide.",
  },
  {
    question: "What Are The Benefits Of Working With A Shopify Design Agency",
    answer:
      "A Shopify design agency combines visual creativity with technical know-how. They focus on crafting beautiful, functional storefronts that reflect your brand while aligning with eCommerce best practices.",
  },
  {
    question: "Can A Shopify Website Design Agency Help With Branding Too",
    answer:
      "Absolutely. Many agencies go beyond layout and aesthetics by incorporating brand strategy, messaging and cohesive visuals. This ensures that every element supports your business identity.",
  },
  {
    question: "What Should I Look For In A Shopify Design Services Provider",
    answer:
      "Look for a provider with proven experience, a strong portfolio, client testimonials and an understanding of design and conversion optimization. They should also stay updated with Shopify’s latest features and updates.",
  },
  {
    question: "How Do I Know If I Need A Shopify Website Agency Or A Template",
    answer:
      "A professional agency is better if you’re looking for a customized experience that aligns closely with your brand and business goals. Templates may be cost-effective, but they lack the flexibility and polish of a professionally developed store.",
  },
  {
    question: "What Role Does User Experience (UX) Play In Shopify Store Success",
    answer:
      "UX is critical in guiding visitors through your site, encouraging purchases and reducing cart abandonment. Navigation, page speed, mobile responsiveness and clear calls to action are all part of good UX design.",
  },
  {
    question: "How Can A Web Design Company Support Long‑Term Growth",
    answer:
      "A Shopify web design company doesn’t just launch your store. They provide ongoing support, updates and optimization. Their strategies evolve with your business, helping you scale efficiently and stay competitive.",
  },
  {
    question:
      "How Does A Shopify Web Design Agency Support A Brand Rebrand Or Site Migration",
    answer:
      "During transitions, the agency oversees technical implementation and aligns structure with the refreshed brand identity to maintain a smooth customer journey.",
  },
  {
    question:
      "What Strategies Does A Shopify Website Design Agency Use To Improve Conversions",
    answer:
      "Conversion improvements often involve user testing, simplified navigation, fast-loading pages and design decisions backed by analytics and behavioral insights.",
  },
  {
    question: "Can Shopify Design Services Help With Global eCommerce Expansion",
    answer:
      "Expansion into international markets benefits from localization features and storefront adaptations to meet regional expectations.",
  },
  {
    question:
      "What Advantages Does A Shopify Web Design Company Offer For Mobile‑First Stores",
    answer:
      "Mobile-focused storefronts demand streamlined visuals, responsive themes and UX elements built to perform well across all devices—especially smartphones.",
  },
  {
    question:
      "When Should You Hire A Shopify Website Agency Over Doing It In‑House",
    answer:
      "An external team is better when a business needs fast scaling, advanced features or expert implementation that internal staff can’t support efficiently.",
  },
  {
    question:
      "What Role Does A Shopify Website Developer Play In Custom Functionality",
    answer:
      "The developer handles specialized features, such as custom scripts, app integrations and advanced filtering options, that enhance the storefront’s flexibility.",
  },
  {
    question:
      "Is Custom Shopify Website Development Necessary For Niche Products",
    answer:
      "Tailored development is often the only way to deliver unique shopping experiences, accommodate unusual product types or introduce logic unsupported by default tools.",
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

export function ShopifyWebDesignFaq() {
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
