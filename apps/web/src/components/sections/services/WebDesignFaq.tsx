"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Web Design FAQ — outer panel and copy from Figma node 216:3754.
 *
 * The Figma source spec'd two different overlay treatments for the
 * plus/minus toggle (cream-on-cream when open, black when closed),
 * but we render the unified `<ToggleIcon />` here so every collapse/
 * expand surface on the site reads identically. Reverting to the
 * Figma-spec'd two-state overlay would mean reintroducing the inline
 * div + invert filter; intentionally not doing that.
 *
 * Pixel-perfect outer:
 *  - `bg-[#f6f4f1] p-[80px]` (cream-on-cream — NOT the `#fbfbfb`
 *    other light cards use, no rounded corners)
 *  - Inner content rail fixed at `w-[940px]`, `gap-[32px]`
 *  - Heading 36px Manrope ExtraBold dark, centered
 *  - Sub copy 16px Inter Regular `#333`, centered
 *  - Rows container `gap-[16px]`
 *
 * Each row:
 *  - `border-b border-[#a0a7b8] gap-[12px] pb-[24px]`
 *  - Header: question (20px Manrope ExtraBold dark) + shared 48×48
 *    `<ToggleIcon expanded />` plus/minus glyph
 *  - Body: 16px Inter Regular `#333`, only rendered when open
 *
 * Multi-open accordion: every row starts CLOSED; clicking a row
 * toggles its own state independently of the others.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: FaqRow[] = [
  {
    question: `How does WellsGroup’s "Systems Engineering" approach differ from a traditional creative agency?  `,
    answer:
      "Most agencies focus on the visual layer of a website, but WellsGroup prioritizes technical integrity and high-performance architecture. We treat website development as an engineering discipline rather than a creative project, ensuring the site functions as a reliable component of your broader digital ecosystem. This means focusing on how the site handles traffic, integrates with internal databases, and adapts as your business requirements evolve.",
  },
  {
    question:
      "Why do you build modular, clean architectures instead of using generic templates or bloated plugins?",
    answer: `Generic templates and excessive third-party plugins often slow down performance and create significant security risks. We build modular architectures from the ground up to ensure the system is fast, secure, and ready for rapid change. This "engineering for operations" mindset reduces your total cost of ownership and prevents the platform from becoming a liability during high-traffic periods. `,
  },
  {
    question:
      "How do your websites integrate with my existing business workflows, such as CRM or ERP systems?  ",
    answer: `WellsGroup specializes in deep-API integration, ensuring your website is not an isolated asset. For example, a lead captured on a front-end landing page can be automatically synced to your sales team's CRM with full context. This synchronization reduces manual data entry, prevents human error, and provides a "Single Source of Truth" across your entire organization. `,
  },
  {
    question: `What technical standards do you follow to ensure the website survives "production pressure"?  `,
    answer:
      "Since our founding in 2022, we have focused on building for reliability under real-world usage. This includes optimizing every layer of the site—from server-side configurations to front-end delivery—using content delivery networks (CDNs) and efficient code structures. We ensure the platform remains fast and functional even as your user base and content volume grow. ",
  },
  {
    question:
      "How does your development process support my long-term SEO and search visibility?  ",
    answer: `Search engines prioritize websites that offer superior technical experiences. Our engineering team focuses on "Core Web Vitals," mobile-first responsiveness, and semantic code that allows search engine crawlers to easily index your site's hierarchy. By building the technical foundation correctly, we create sustainable organic growth that doesn't rely on short-term marketing tactics. `,
  },
  {
    question:
      "Can my internal team manage the website content without a developer?  ",
    answer:
      "Yes. We build intuitive management interfaces that empower your team to handle daily tasks and update information while maintaining the integrity of the underlying architecture. This creates a balance between operational flexibility for your staff and technical stability for the core system code. ",
  },
  {
    question:
      "What kind of security protocols are implemented during the website development phase?  ",
    answer:
      "Security is a core technical principle, not an afterthought. We implement industry-standard encryption, robust authentication methods, and regular system updates to protect your business and its users. By building on secure foundations, we significantly reduce the risk of downtime and data breaches that could damage your reputation. ",
  },
  {
    question: `How does your role as an "Operator" continue after the website launch?`,
    answer:
      "The launch is the beginning of the system's operational life. WellsGroup remains involved to monitor performance, resolve bottlenecks, and perform regular security audits. This ongoing technical support allows business leaders to focus on their core operations while we handle the technical maintenance and troubleshooting. ",
  },
  {
    question:
      "Are your websites built to scale for international markets or new service lines?  ",
    answer:
      "Absolutely. Our modular structure allows for new features or international sections to be added without a complete rebuild of the existing foundation. This growth readiness ensures that your technical infrastructure supports your most ambitious goals as your business expands. ",
  },
  {
    question:
      "Which industries do you typically serve with these complex website systems?  ",
    answer:
      "We specialize in high-stakes industries like logistics, SaaS, media, and education. These sectors require high uptime, reliable data handling, and the ability to process complex user interactions. We tailor the architecture to the specific demands of each sector, such as low-latency tracking for logistics or stability for high-concurrency educational platforms. ",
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

export function WebDesignFaq() {
  // Multi-open accordion: every row starts CLOSED; clicking a row's
  // chevron toggles its own state independently of the others.
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set(),
  );

  const toggle = (index: number) => {
    setOpenIndices((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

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
              Find answers to common questions about our services, approach,
              and how we design, build, and operate reliable digital systems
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
