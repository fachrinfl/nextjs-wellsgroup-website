"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Digital Marketing FAQ — Figma node 250:3054 ("Section - Digital
 * Marketing FAQ's"). This is the detailed standalone FAQ design;
 * the in-page FAQ section (648:34174) uses the same overlay treatment
 * but a slightly different outer panel — we follow 250:3054 here.
 *
 * Pixel-perfect outer:
 *  - `bg-[#f6f4f1] p-[80px]` (cream `--background-1`, uniform 80px
 *    padding, NO rounded corners — the panel is flat-edged, not the
 *    `rounded-[64px]` shell other FAQ-adjacent sections use)
 *  - Inner content rail fixed `w-[940px]`, `gap-[32px]`
 *  - Heading: 36px Manrope ExtraBold dark, centered
 *  - Sub copy: 16px Inter Regular `#333`, centered
 *  - Rows container: `gap-[16px]`
 *
 * Each row:
 *  - `border-b border-[#a0a7b8] gap-[12px] pb-[24px]`
 *  - Header: question (20px Manrope ExtraBold dark) + 48×48
 *    `bg-[#0f0f0f] rounded-[12px]` overlay holding 24×24 plus/minus
 *    glyph (BOTH states use the same black overlay per Figma —
 *    different from the Web Design FAQ where the open state uses a
 *    cream `#e8e1d8` overlay; on this page only the glyph swaps)
 *  - Body: 16px Inter Regular `#333`, only rendered when open
 *
 * Multi-open accordion: every row starts CLOSED; clicking a row
 * toggles its own state independently.
 */

type FaqRow = { question: string; answer: string };

const rows: FaqRow[] = [
  {
    question: "What Is Digital Marketing?",
    answer:
      "Digital marketing encompasses all aspects and activities of marketing an organization, business or brand across digital channels on the Internet. Digital marketing strategies and tactics are crafted to target specific online audiences across a variety of internet-connected devices.\n\nDigital marketing includes optimization across search engines (the likes of Google and Bing), visibility and engagement on social media platforms, email marketing communications, website design and development and integrated applications to connect and engage with prospects and customers.",
  },
  {
    question:
      "What Is Omnichannel Personalization And How Does WellsGroup Use It?",
    answer:
      "Omnichannel personalization is the process of delivering a consistent, personalized customer experience across all platforms. Our digital marketing professionals integrate data and automation to deliver cohesive, customer-centric strategies that drive revenue.",
  },
  {
    question: "What Does A Digital Marketer Do?",
    answer:
      "A digital marketer is a marketing specialist or experienced website marketing service provider who understands how to develop and deploy effective marketing strategies online. A digital marketer understands connecting with an online audience. Trusted local internet marketing services providers can ensure your brand engages with your consumer from the first point of contact through after-sales service.",
  },
  {
    question: "Would My Business Benefit From Digital Marketing Services?",
    answer:
      "Every single brand needs an online representation of its business. However, your digital footprint won’t have any impact if you don’t market it successfully. Every business would benefit from an ongoing, comprehensive digital marketing strategy and the support of an expert marketing team.",
  },
  {
    question: "Do You Provide Custom Digital Marketing Framework?",
    answer:
      "Yes. Our internet marketing company takes a 360-degree approach to online marketing. We review your current marketing strategies and digital presence, set key performance indicators (KPIs), identify your brand personality and integrate your customer experience at all levels of your strategy-building. These local internet marketing services allow us to create a structured marketing framework that optimizes all your digital touchpoints.",
  },
  {
    question:
      "What Can I Expect From WellsGroup’s Campaign Monitoring And Evaluation Process?",
    answer:
      "At WellsGroup, we establish your campaign metrics and perform regular monitoring and evaluation to determine the success of our digital marketing services. Using Google Analytics results, we adjust your online marketing tactics and improve your approach to audience targeting to put you in a stronger financial position.",
  },
  {
    question:
      "How Cost-Effective Is Digital Marketing Compared With Traditional Marketing?",
    answer:
      "Digital marketing is cost-effective because you can directly reach your ideal audience with your message. Consider that traditional marketing casts a wide net across the general public. In contrast, inbound marketing services take a targeted approach and engage the consumer with the right message at the right time. You can easily measure your digital marketing efforts and the associated costs, allowing you to mitigate unnecessary spending. This is far more difficult with traditional marketing campaigns. Furthermore, the costs associated with hiring a digital marketing agency depend on the project scope.",
  },
  {
    question: "How Do You Identify A Successful Digital Marketing Company?",
    answer:
      "Look for a digital advertising services provider that takes the time to assess your current and future marketing needs. A digital marketing agency worth its salt won’t promise immediate results because digital strategies take time to yield results. But it will boast an expert web marketing services team able to identify needs and gaps in your current strategy. What’s more, they will work with you to establish outcomes, align with your goals and offer consistent, transparent reporting. Be cautious about companies offering a quick fix. Choose a digital marketing service provider with proven successes, client testimonials and case studies and outstanding reviews across their services.",
  },
  {
    question: "What Makes Your Digital Marketing Company Stand Out?",
    answer:
      "Unlike other internet marketing service providers, Thrive focuses on building strong client relationships and achieving tangible results. We deliver substance, not empty promises, with affordable digital marketing services that maximize your budget, ensuring you get the most return on investment (ROI).",
  },
  {
    question: "What Types Of Marketing Services Does WellsGroup Offer?",
    answer:
      "WellsGroup provides full-spectrum website marketing services designed to help businesses attract, engage and convert customers online. Our offerings include SEO, PPC, social media marketing, content creation, email campaigns and website optimization. These customized internet marketing strategies are designed to strengthen your brand visibility and revenue growth.",
  },
  {
    question: "How Does Your Internet Marketing Content Team Drive Results?",
    answer:
      "Our digital marketing company creates high-quality, data-driven content that aligns with user intent and your brand’s goals. From blog posts and landing pages to video scripts and infographics, every asset we produce supports your conversion optimization efforts.",
  },
  {
    question: "What Role Does A Digital Marketing Expert Play In My Success?",
    answer:
      "An internet marketing service expert analyzes your data, identifies growth opportunities and implements proven tactics across channels. They ensure your digital marketing solutions are continuously refined for better engagement and ROI.",
  },
  {
    question: "How Do Digital Advertising Services Help My Business Grow?",
    answer:
      "WellsGroup’s digital marketing methods focus on optimizing ad copy, visuals and bidding strategies to boost visibility and maximize your return on ad spen",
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

export function DigitalMarketingFaq() {
  // Multi-open accordion: every row starts CLOSED. Clicking a row's
  // chevron toggles its own state independently of the others.
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set(),
  );

  const toggle = (index: number) =>
    setOpenIndices((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div className="bg-[#f6f4f1] flex flex-col items-center p-[80px] relative shrink-0 w-full">
      <div className="flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-[940px]">
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
              Find answers to common questions about WellsGroup digital
              marketing services, strategies, and results.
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
