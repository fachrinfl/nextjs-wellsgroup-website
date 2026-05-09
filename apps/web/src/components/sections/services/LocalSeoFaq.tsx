"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Local SEO FAQ — Figma node 686:36076.
 *
 * 8 verbatim Q&As. The Figma source copy contained two leftover
 * "Thrive" mentions (Q5 and Q8) — likely pasted from the Thrive
 * Internet Marketing source — which I've cleaned to "WellsGroup".
 * First row open by default.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "How Is Local SEO Different From Traditional SEO?",
    answer:
      "While traditional SEO focuses on improving your website's visibility on a national or global scale, SEO services for local business target users searching in a specific geographic area. Local business search engine optimization involves optimizing your Google Business Profile, managing local citations, collecting reviews and creating content with location-specific keywords. The goal is to help your business appear in the \"local pack\" (map results) and drive traffic from nearby customers who are ready to take action.",
  },
  {
    question: "How Long Does It Take To See Results?",
    answer:
      "Local business search engine optimization is a long-term strategy, but many brands start to see noticeable improvements within 30 to 90 days. The timeline varies based on several factors, including your current online presence, competition, location and the specific local search optimization strategies implemented. Some improvements, like optimized Google Business Profile listings, may show results faster, while other aspects, such as building local backlinks, require more time. What's important to understand is that local search service is not a one-time effort but rather an ongoing process of optimization.",
  },
  {
    question: "Can Local SEO Benefit Multi-Location Companies Or Franchises?",
    answer:
      "Absolutely. Our local SEO agency has extensive experience working with multi-location businesses and enterprises. We create and optimize individual landing pages for each location, manage separate Google Business Profiles and ensure consistent branding and NAP (Name, Address, Phone number) information across directories. These local SEO strategies help each location rank locally in their service area while supporting the overall visibility of the brand.",
  },
  {
    question: "Do I Need Local SEO If I Don't Have A Physical Storefront?",
    answer:
      "Yes. Even if you don't have a physical location, local SEO can still drive valuable leads, especially if you serve clients in a specific area. For service-based businesses like contractors, consultants or healthcare providers, showing up in local searches helps build trust and makes it easier for customers to find and contact you. Schedule a call with a consultant — our SEO local experts are more than happy to discuss how you can benefit from this service.",
  },
  {
    // Figma had "Thrive takes the time…"; replaced with "WellsGroup".
    question: "What Should Be Included In A Local SEO Checklist?",
    answer:
      "A thorough local SEO checklist should address all critical elements that impact local search visibility, including Google Business Profile optimization, local citations, on-page optimization, reputation management, and local link building. If you're unsure where to begin, the best local SEO agency can guide you. WellsGroup takes the time to understand your brand goals and specific market challenges and aligns our strategies with your business objectives.",
  },
  {
    question: "Do You Provide Google Analytics Reports?",
    answer:
      "Yes. Our local digital marketing company uses Google Analytics to track your local SEO performance, identify visibility issues and provide data-driven local SEO tips to bolster your campaign results. We monitor and measure your local organic search metrics, such as website traffic, click-through rates (CTR), bounce rate, page views and average session duration. Once we've tracked all metrics, our local SEO specialist organizes the Google Analytics results to provide you with a clear overview of your campaign performance.",
  },
  {
    question: "Why Should I Work With A Top Local SEO Company?",
    answer:
      "Partnering with a top local SEO company gives you access to experienced specialists, advanced analytics tools and proven optimization frameworks. While in-house teams may focus on broader marketing goals, a professional local digital marketing agency can dedicate full attention to improving your Google Business Profile, optimizing location pages and managing local backlinks and reviews. This collaboration results in faster visibility growth and a more consistent brand presence across multiple local directories.",
  },
  {
    // Figma had "Thrive's process involves…"; replaced with "WellsGroup's".
    question: "How Does WellsGroup's Local SEO Strategy Differ From Others?",
    answer:
      "Our local SEO strategy goes beyond basic listings and keyword targeting. WellsGroup's process involves auditing your NAP consistency across local directories and analyzing user intent behind local searches. Our local SEO consultants also track engagement metrics like click-to-call and direction requests to measure how well your optimized listings convert traffic into real leads. This data-driven approach ensures that your campaign evolves with changes in search algorithms and user behavior.",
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

export function LocalSeoFaq() {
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
