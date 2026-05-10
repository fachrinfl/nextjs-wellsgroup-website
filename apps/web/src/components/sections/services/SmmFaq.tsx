"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Social Media Marketing FAQ — Figma node 834:27376 (FAQ section
 * 834:29006). 11 verbatim Q&As. Figma renders all 11 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is Social Media Marketing?",
    answer:
      "Social media digital marketing is a strategy that goes beyond posting updates. It includes community management, paid advertising, influencer partnerships, social media reputation management and performance analytics. When executed strategically, social media agency services help businesses strengthen brand loyalty, humanize their voice and convert social followers into long-term customers.",
  },
  {
    question: "Why Should I Use Social Media For My Business?",
    answer:
      "Social media platforms are used daily by the majority of people worldwide. You would be doing your brand a disservice not to use these platforms to boost engagement with your target audience and increase online visibility. Many consumers seek out a brand’s social media pages or profile to review before making a purchase decision. You must create a social presence for your business, so your existing and potential customers can review your online activity and engage with you in a more casual manner. Consumers who are not ready to purchase are more likely to engage in a Facebook chat or reach out via Twitter or LinkedIn, rather than requesting a consultation through your website form.",
  },
  {
    question: "Which Platforms Should I Sign Up For?",
    answer:
      "It’s essential to research and identify which social media channels are preferred by your target audience. Armed with this insight, ensure you optimize your presence on each platform where your audience is likely to engage. Furthermore, consider the types of products and services you offer and find a platform that better suits your brand and messaging. Lastly, account for your business goals and consider the platforms that best support you in achieving them. Contact our social media consultancy firm today to help you choose the right platforms for your needs.",
  },
  {
    question: "How Often Should I Post On My Social Channels?",
    answer:
      "This depends entirely on the platform, as each social channel has parameters that need to be met for you to use the platform in an optimized way. The frequency of posting and the optimal time to post differ between social platforms. An excellent social media manager will know these best practices. If you are handling your social media yourself, consider conducting research into the frequency and length of your posts, as well as the optimal time to publish them. Not sure where to start? Our social media marketing company is here to help. Schedule a call with us.",
  },
  {
    question: "What’s The Difference Between Ads And Posts?",
    answer:
      "When you post content on social media, you are sharing information for your followers and the general public to see organically. However, an ad on social media is paid advertising. You can create your unique ad, target your audience by demographics and interests and ensure your brand is positioned in front of your ideal consumer.",
  },
  {
    question: "What Are Promoted or Boosted Social Posts?",
    answer:
      "Some social channels offer you the option of boosting organic posts or promoting them for a nominal fee to guarantee more people see your post. This is a good idea for those posts that do particularly well or are promoting a special offer. On different platforms, you can set up an advertisement directly from the post to increase engagement or set up a more advanced ad through the channel’s advertising platform.",
  },
  {
    question: "How Much Should I Spend On Social Media Marketing?",
    answer:
      "Your social media advertising spend relies entirely on the amount of budget you can put aside. This is not a particularly expensive advertising route, but the more you spend, the more you derive value and get results. You need to create your social media advertising spend to align with each of the platform’s limitations, too. For instance, Facebook has a minimum daily ad spend and it’s recommended that you begin investing with a minimum spend. Once you have an idea of what works and what doesn’t, you can start increasing your budget and quickly enjoy a positive return on your investment.",
  },
  {
    question: "Do I Get A Custom Social Media Marketing Strategy?",
    answer:
      "Yes. WellsGroup enhances your social media engagement and marketing efforts with a customized social media marketing strategy tailored to your specific needs and budget. Our social media marketing experts identify your target audience to create effective social media digital marketing plans that drive higher ROI. More importantly, we utilize analytics and data-tracking tools to improve your strategies and target specific keywords and topics relevant to your brand.",
  },
  {
    question: "Do You Provide Paid And Organic Specialists?",
    answer:
      "Yes. At WellsGroup, we ensure our clients are matched with a subject matter expert. Our social media marketing firm comprises organic and paid strategists with years of expertise and experience, so you can rest easy knowing your campaign is well taken care of. Although paid and organic social media marketing are very different aspects, we implement a cohesive strategy to maximize your social media marketing conversions.",
  },
  {
    question: "What Do Social Media Consultants Do?",
    answer:
      "Social media marketing consulting experts are professionals who help businesses develop and execute strategies to increase engagement and conversions on social platforms. They analyze your brand’s current presence, identify opportunities for growth and implement data-driven tactics to enhance performance. From content creation and audience targeting to campaign optimization and analytics, social media marketing consultants ensure your business achieves measurable results.",
  },
  {
    question: "Does WellsGroup Provide Consulting Services?",
    answer:
      "Absolutely. We offer social media consulting services to help you decide whether social media digital marketing or advertising is the best move for your brand. Let’s talk about your next social media posting service.",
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

export function SmmFaq() {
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
