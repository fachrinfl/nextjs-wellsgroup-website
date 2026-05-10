"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Link Building FAQ — Figma node 870:40063 (FAQ section 870:41391).
 * 8 verbatim Q&As. Figma renders all 8 expanded; production opens
 * just the first row to keep the section digestible.
 *
 * Preserved Figma copy quirks:
 *  - NONE of the 8 questions end with `?` — every question is a
 *    Title-Case statement-shaped string.
 *  - Q8 contains U+2011 in `In‑House`.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Is White Hat Link Building Service And Why Does WellsGroup Focus On It",
    answer:
      "White hat SEO backlinks service is a Google-approved SEO strategy focused on earning links through high-quality content and ethical outreach. WellsGroup’s link building experts focus on this approach because it delivers sustainable results. Securing backlinks from reputable sources protects your site from penalties while steadily improving your search rankings.",
  },
  {
    question: "How Does WellsGroup’s Backlink Service Work",
    answer:
      "Our local link building services begin with a comprehensive analysis of your website and competition. We then identify high-quality, relevant websites for potential partnerships and create personalized outreach campaigns. Once we secure opportunities, we develop informative content that naturally incorporates links to your site. Throughout the process, our white label link building company provides transparent reporting so you can track progress and return on investment (ROI). Our link building tactics focus on building relationships that result in sustainable, long-term benefits.",
  },
  {
    question:
      "How Long Does It Take To See Results From Outreach Link Building Service",
    answer:
      "Link building is a long-term strategy that typically shows measurable results within 3-6 months. Initial improvements in search visibility and ranking may begin to appear within the first few months, but the full impact of our backlink building service usually becomes apparent after six months of consistent work. The timeline varies based on your industry competitiveness, current site authority and target keywords. We provide regular progress reports to track improvements throughout the campaign.",
  },
  {
    question:
      "What Makes WellsGroup’s Link Building Services Different From Other Agencies",
    answer:
      "Unlike other local link building service providers, WellsGroup focuses on quality over quantity. We don’t purchase links from networks. Our experts manually research and vet each opportunity, building genuine relationships with publishers and content creators in your industry. Our SEO backlink agency also integrates link building with your overall content strategy, ensuring acquired links support your broader business goals rather than existing in isolation.",
  },
  {
    question: "How Do You Measure Link Building Success",
    answer:
      "We track multiple metrics to measure the success of our link building outreach service, including the number and quality of links acquired, improvements in domain authority, referral traffic from those links, keyword ranking improvements and overall organic search visibility. Every month, you’ll receive a comprehensive report detailing these metrics and how they impact your business goals. Our link building SEO company focuses on meaningful metrics that translate to business growth rather than vanity metrics that don’t impact your bottom line.",
  },
  {
    question: "Do You Offer White Label Link Building Service",
    answer:
      "Yes, we do. WellsGroup’s white label link building solutions are designed for agencies that want to offer high-quality SEO without building an in-house team. You get expert link building outreach service under your brand while we handle the technical work. It’s a smart way to boost your offerings and deliver results to your clients without stretching your resources.",
  },
  {
    question: "How Much Does SEO Backlink Service Cost",
    answer:
      "The cost of quality link building services varies widely depending on several factors, including the volume of links needed, overall SEO scope, industry competition and link acquisition goals. WellsGroup focuses on value over volume, offering transparent pricing based on your goals and budget. Schedule a call today to learn more about our outreach link building service pricing.",
  },
  {
    question:
      "Is It Better To Hire An In‑House Team Or Outsource SEO Backlink Services",
    answer:
      "Outsourcing SEO backlink services typically provides access to established processes, existing publisher relationships and specialized expertise without the overhead of a full-time salary. Agencies can often secure placements more efficiently due to their existing networks. However, an in-house specialist might develop deeper knowledge of your specific brand and can integrate more closely with your content team. Consider your budget, the competitive landscape of your industry and whether you have enough consistent work to justify a full-time position.",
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

export function LinkBuildingFaq() {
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
