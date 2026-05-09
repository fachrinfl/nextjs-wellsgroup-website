"use client";
import { ToggleIcon } from "@/components/ui/ToggleIcon";
import { useState } from "react";

/**
 * Strategy Development FAQ — Figma node inside 664:36453.
 *
 * Visual matches the canonical service-page FAQ shell used by every other
 * sub-service (DigitalMarketingFaq, CustomWebsiteFaq, …):
 *  - `bg-[#f6f4f1] p-[80px]`, no rounded corners
 *  - Inner content rail fixed `w-[940px]`, `gap-[32px]`
 *  - Heading: 36px Manrope ExtraBold dark, centered
 *  - Sub copy: 16px Inter Regular `#333`, centered
 *  - Rows container: `gap-[16px]`
 *  - Each row: `border-b border-[#a0a7b8] gap-[12px] pb-[24px]`,
 *    20px ExtraBold question + 48×48 black overlay holding the
 *    plus/minus glyph (handled inside `ToggleIcon`)
 *
 * Multi-open accordion: every row starts CLOSED; clicking a row toggles
 * its own state independently.
 */

type FaqRow = { question: string; answer: string };

const rows: FaqRow[] = [
  {
    question: "What Does A Marketing Strategy Agency Do?",
    answer:
      "A digital strategy agency helps businesses identify their goals, target audiences, marketing opportunities, strengths, weaknesses and most effective channels to reach and convert customers. Our digital marketing agency's strategy experts analyze data and industry trends to create a custom roadmap that guides every aspect of your marketing. From SEO and PPC to content and social media, we align tactics with your overarching marketing goals for measurable success.",
  },
  {
    question: "Why Is Digital Strategy Development Important?",
    answer:
      "Developing a strategy for digital marketing is the foundation for long-term marketing success. Without a clear roadmap, businesses often waste time and budget on disconnected efforts. Our digital agency's strategy experts ensure your campaigns are tailored to your goals to help you outperform competitors and capture targeted market share.",
  },
  {
    question:
      "How Do You Measure The Success Of A Marketing Strategy For Website?",
    answer:
      "Our digital agency's strategy specialists establish key performance indicators (KPIs) during the initial planning phase, including organic traffic growth, lead generation volume, conversion rates, customer acquisition costs and return on investment (ROI). We provide detailed reports that show how each component of your marketing online strategy contributes to your overall business objectives, allowing for data-driven adjustments to maximize your marketing effectiveness.",
  },
  {
    question: "How Does A Strategic Digital Marketing Approach Work?",
    answer:
      "Strategic digital marketing involves setting specific, measurable, attainable, realistic and time-bound (SMART) goals, identifying key performance indicators (KPIs), understanding your target audience and choosing the right digital channels. This approach ensures all efforts, from paid ads to email campaigns, support one cohesive digital marketing growth strategy that delivers measurable results.",
  },
  {
    question:
      "What Industries Benefit From Professional Online Website Marketing Strategies?",
    answer:
      "Virtually any industry can benefit from expert marketing strategy solutions. A custom marketing tactic enables businesses to address unique customer behaviors, market trends and sales cycles within their specific industry.",
  },
  {
    question:
      "How Long Does It Take To See Results From A Digital Marketing Growth Strategy?",
    answer:
      "Results vary depending on the online website marketing strategies implemented and your starting point. At WellsGroup, we leverage data and analytics to develop a strong online campaign strategy that drives both short-term wins and long-term growth milestones.",
  },
  {
    question:
      "When's The Best Time To Prioritize The Development Of A Marketing Strategy?",
    answer:
      "If your business is looking to grow, struggling with disconnected efforts or unsure where to focus your resources, it's time to invest in marketing strategy online solutions. Our marketing online strategy experts can help you evaluate your readiness and build a roadmap for sustainable success.",
  },
  {
    question:
      "Can You Develop Strategies For Businesses With Limited Marketing Budgets?",
    answer:
      "Absolutely. Our digital marketing agency's strategy experts work closely with you to develop a plan that maximizes impact regardless of budget constraints. We understand that not every business has unlimited resources, which is why our process includes budget optimization recommendations and phased implementation plans. We prioritize high-impact, cost-effective tactics that deliver measurable results quickly, then reinvest those gains into expanded marketing efforts.",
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
        <p className="flex-[1_0_0] font-display font-extrabold leading-[28px] min-w-px text-[20px] text-[#0f0f0f]">
          {row.question}
        </p>
        <ToggleIcon expanded={isOpen} />
      </button>
      {isOpen ? (
        <div className="subservices-enter flex flex-col items-start relative shrink-0 w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full whitespace-pre-wrap">
            {row.answer}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function StrategyDevelopmentFaq() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) =>
    setOpenIndices((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div className="bg-[#f6f4f1] flex flex-col items-center p-[80px] relative shrink-0 rounded-[64px] w-full">
      <div className="flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-[940px]">
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
              Find answers to common questions about our services, approach, and
              how we design, build, and operate reliable digital systems
              tailored to your business needs.
            </p>
          </div>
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
    </div>
  );
}
