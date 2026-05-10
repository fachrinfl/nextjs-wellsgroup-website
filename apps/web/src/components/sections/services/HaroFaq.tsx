"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * HARO Link Building FAQ — Figma node 870:42717 (FAQ section
 * 870:44045). 8 verbatim Q&As. Figma renders all 8 expanded;
 * production opens just the first row to keep the section
 * digestible.
 *
 * All 8 questions correctly end with `?` (no missing-`?` copy bug
 * like the Digital PR sister page). Q8 contains U+2011 in
 * `Cost‑Effective`.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is HARO And How Does It Work?",
    answer:
      "Some links are more valuable than others, and HARO (Help a Reporter Out) helps you earn these powerful links by connecting journalists with expert sources in your field. Through strategic, well-crafted responses to journalist queries, HARO link building gives your brand a chance to be featured in a journalist’s article and receive a backlink to your site.",
  },
  {
    question: "How Do HARO PR Services Differ From Traditional PR?",
    answer:
      "Unlike traditional PR, which includes press releases and offline media relations, HARO link building focuses specifically on online reputation building and link acquisition through media outreach services. WellsGroup’s approach includes strategic keyword targeting, ensuring earned links are relevant to your SEO goals. We track which publications feature your expertise, monitor the quality of Help a Reporter Out backlinks received and provide detailed reports on how these efforts impact your online visibility and domain authority.",
  },
  {
    question: "How Does HARO Help With SEO?",
    answer:
      "Using HARO outreach for links is a powerful tactic to improve domain authority and boost organic search rankings. By earning links from high-authority publications, WellsGroup helps your website gain credibility in the eyes of search engines, ultimately improving visibility. HARO for SEO backlinks is especially valuable because it relies on editorial, non-paid links that Google sees as trustworthy.",
  },
  {
    question: "How Do You Measure HARO Link Building ROI?",
    answer:
      "HARO link building ROI is measured through multiple metrics, including link placements, domain authority growth, search ranking improvements and organic traffic increases. WellsGroup tracks each query responded to, placement rate and resulting link quality. We provide detailed reports showing the domain authority of linking sites, anchor text distribution and estimated value of earned links.",
  },
  {
    question:
      "What Kind Of HARO Links Can I Expect From WellsGroup’s Services?",
    answer:
      "With WellsGroup, you can expect Help a Reporter Out backlinks from leading news sites, blogs and industry-specific publications. These are premium link building opportunities that are difficult to obtain through traditional means. Each HARO link is earned, not bought, ensuring long-term SEO benefits and increased trust with your audience.",
  },
  {
    question: "Can I Choose Which Topics Or Industries To Target With HARO?",
    answer:
      "Yes, we only respond to queries that align with your expertise, brand voice and industry focus. Whether you’re in eCommerce, SaaS, legal or health, WellsGroup ensures our professional link building efforts align with and contribute to your overall digital marketing campaigns.",
  },
  {
    question: "Is HARO Link Building Strategy Suitable For All Industries?",
    answer:
      "The versatility of HARO means that even niche industries can benefit from it. Specialized publications often use HARO to find subject matter experts, creating opportunities for authority backlink service across various sectors.",
  },
  {
    question:
      "Are HARO PR Services Cost‑Effective Compared To Other Link Strategies?",
    answer:
      "Yes. WellsGroup’s media outreach services offer a high return on investment. Compared to paid placements or influencer collaborations, HARO links are often free to publish and can yield long-term SEO dividends, making it a smart choice for premium link building on a budget.",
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

export function HaroFaq() {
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
