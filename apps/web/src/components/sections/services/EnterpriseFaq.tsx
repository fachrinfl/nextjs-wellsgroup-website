"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Enterprise Digital Marketing FAQ — Figma node 674:25666.
 *
 * 15 verbatim Q&As pulled from Figma. All 15 are rendered open by
 * default in the design (every toggle shows the minus glyph) — for
 * production we open just the first row to keep the section
 * digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Does Enterprise Marketing Management Include That Smaller Businesses May Not Need?",
    answer:
      "An enterprise marketing solution involves managing complex marketing workflows across multiple departments or geographic regions. These components are typically unnecessary for single-market businesses.",
  },
  {
    question:
      "How Is An Enterprise Advertising Agency Different From A Traditional One?",
    answer:
      "An enterprise marketing management firm offers full-service capabilities at scale, with dedicated teams for market localization. Their solutions are explicitly tailored for complex business structures.",
  },
  {
    question: "What Should I Look For In An Enterprise Marketing Solution?",
    answer:
      "Scalability, integration with your CRM and analytics tools and modular services that adapt to your evolving business units are critical components to look for.",
  },
  {
    question:
      "Why Choose A Digital Marketing Agency For Enterprise Companies Instead Of SMB Providers?",
    answer:
      "Agencies built for enterprise challenges understand layered approval processes, governance structures and the need for deep analytics across diverse markets.",
  },
  {
    question:
      "What Makes Digital Marketing For Enterprise Organizations More Complex?",
    answer:
      "Digital marketing for enterprise strategies must balance global consistency with regional nuance. They require cross-channel coordination and in-depth performance attribution modeling.",
  },
  {
    question:
      "How Does An Enterprise Digital Marketing System Support Global Growth?",
    answer:
      "It centralizes campaign management while supporting localization, enabling brands to operate regionally while maintaining a unified voice.",
  },
  {
    question:
      "Is Enterprise-Level Digital Marketing Suitable For Franchise Models?",
    answer:
      "Yes. It supports centralized branding with localized execution, helping franchises maintain consistency while adapting to regional market conditions.",
  },
  {
    question: "When Should I Invest In Enterprise Digital Marketing Consulting?",
    answer:
      "Consulting provides clarity and direction when you need to realign long-term marketing goals with business objectives or untangle underperforming campaign frameworks.",
  },
  {
    question: "What Does An Enterprise Digital Marketing Consultant Help Me Solve?",
    answer:
      "They identify process inefficiencies, improve channel synergy and develop measurement frameworks that map directly to key performance indicators.",
  },
  {
    question:
      "How Does An Enterprise SEO Marketing Company Handle National Rankings?",
    answer:
      "It builds a strong technical foundation using subdomains or multiple domains, adds structured data to boost search visibility and creates content tailored to different regions and industries. This strategy helps your brand rank across broad and competitive markets.",
  },
  {
    question:
      "How Can I Align My Sales Funnel With An Enterprise Marketing Strategy?",
    answer:
      "Use an enterprise digital marketing system to unify data across all funnel stages. This lets you map buyer journeys accurately and ensure each touchpoint drives prospects toward high-value conversions.",
  },
  {
    question:
      "What Makes A Strong Enterprise Content Marketing Solution In 2026?",
    answer:
      "A strong solution is rooted in subject-matter expertise, scalable production workflows and data-driven distribution strategies across channels.",
  },
  {
    question: "Why Do Large Retail Brands Need An Enterprise eCommerce Solution?",
    answer:
      "It provides robust backend integrations, inventory visibility across multiple locations and adaptable UX design for high-volume traffic.",
  },
  {
    question:
      "What's Unique About An Enterprise SEM Marketing Company's Approach To Paid Media?",
    answer:
      "They manage keyword portfolios at scale and optimize global ad spend allocation. A digital marketing agency for enterprise companies brings the expertise and infrastructure needed to execute these strategies consistently across markets.",
  },
  {
    question:
      "How Do Enterprise B2B Digital Marketing Solutions Support Long Sales Cycles?",
    answer:
      "Enterprise-level digital marketing aligns engagement strategies with each stage of the decision-making process. These solutions keep prospects engaged over extended timelines and influence multiple stakeholders within complex buying groups.",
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

export function EnterpriseFaq() {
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
