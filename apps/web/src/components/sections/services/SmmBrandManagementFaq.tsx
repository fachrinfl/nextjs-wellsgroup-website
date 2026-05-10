"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Social Media Brand Management FAQ — Figma node 835:46185 (FAQ
 * section 835:47717). 17 verbatim Q&As. Figma renders all 17
 * expanded; production opens just the first row to keep the section
 * digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Does A Social Media Brand Manager Do Day‑To‑Day?",
    answer:
      "A branding social media professional oversees the tone, look and messaging of your profiles to ensure cohesion across platforms. They also align campaigns with broader business goals, while managing collaborative efforts between design, content and paid teams.",
  },
  {
    question: "How Do You Differentiate Branding Campaigns From Regular Posts?",
    answer:
      "Campaigns focused on branding are long-term efforts built around visual identity, emotional resonance and storytelling consistency. This goes beyond the scope of regular posts brands publish.",
  },
  {
    question: "What Role Does Social Media Branding Play In Customer Loyalty?",
    answer:
      "It strengthens emotional bonds with your audience by reinforcing your messaging over time. As your brand becomes more familiar and relatable, customers are more likely to engage and remain loyal even when competitors offer similar products or services.",
  },
  {
    question: "Is Branding And Social Media Marketing Only For B2C Companies?",
    answer:
      "Not at all. B2B brands benefit significantly from thought leadership content, consistent visual messaging and relationship-based engagement.",
  },
  {
    question: "How Does Branding Impact Conversion Rates?",
    answer:
      "A recognizable identity shortens the buyer journey by establishing trust earlier. This leads to higher-quality leads and faster decision-making.",
  },
  {
    question: "Why Is Brand Monitoring Important For Reputation Management?",
    answer:
      "It helps you detect and respond to sentiment shifts and competitor comparisons in real-time. Staying proactive allows you to turn potential crises into opportunities for engagement.",
  },
  {
    question: "What Qualifies Someone To Be A Social Media Brand Consultant?",
    answer:
      "Branding and social media marketing consultants typically bring a well-rounded skill set, including strategic content creation, data-driven analytics, compelling brand storytelling and seamless cross-platform campaign execution. Their expertise ensures that every aspect of your digital presence aligns with your brand identity and business objectives.",
  },
  {
    question: "When Should I Hire A Brand Strategist Versus A Generalist?",
    answer:
      "When your business needs a structured brand rollout or a reset after inconsistent messaging, a strategist ensures cohesive alignment across visual design, brand tone, target audience expectations and platform-specific behaviors. They help you create a unified and impactful brand presence.",
  },
  {
    question: "How Can Branding Drive Word‑Of‑Mouth Referrals?",
    answer:
      "Consistent brand exposure in the right communities encourages organic sharing, especially when paired with user-generated content and influencer collaborations.",
  },
  {
    question: "What Are Common Mistakes In Social Media Branding?",
    answer:
      "Over-promoting, ignoring visual consistency and failing to engage meaningfully with your community can all damage credibility and stifle growth. These missteps undermine effective social media brand building, making it harder for your audience to connect with your brand over time.",
  },
  {
    question: "How Often Should You Update Your Branding Strategy?",
    answer:
      "Revisit it quarterly to ensure it still supports your business goals and resonates with evolving audience expectations.",
  },
  {
    question:
      "How Does Brand Management Align With Company Mission Statements?",
    answer:
      "Effective brand building on social media turns your guiding principles into consistent experiences that reinforce what your business stands for in every post, comment and conversation.",
  },
  {
    question: "What Metrics Should Be Tracked For Brand Awareness?",
    answer:
      "Look at reach, impressions, share of voice, branded search traffic and sentiment analysis to understand how visible and favored your brand is online.",
  },
  {
    question:
      "How Can Social Media Marketing Branding Support New Product Launches?",
    answer:
      "A well-executed launch strategy sparks early interest and reinforces your brand identity. This drives higher engagement and positions the product as a natural extension of your brand promise.",
  },
  {
    question: "What Makes Social Media Branding Different From Personal Use?",
    answer:
      "Unlike personal accounts, branded social media demands consistency in voice and visuals, performance tracking, content calendars and a clear framework for managing public interactions. These are all designed to grow brand equity and support business objectives.",
  },
  {
    question:
      "Is Social Media For Brand Building Effective For Niche Markets?",
    answer:
      "Absolutely. Tailored messaging and community-focused content often perform better in smaller, highly engaged segments than broad, mass-market efforts.",
  },
  {
    question:
      "What Are Examples Of Successful Branding Through Social Media?",
    answer:
      "Brands that maintain a consistent tone tend to achieve measurable long-term results. These include stronger customer loyalty, reduced advertising costs and increased potential for viral organic growth.",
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

export function SmmBrandManagementFaq() {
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
