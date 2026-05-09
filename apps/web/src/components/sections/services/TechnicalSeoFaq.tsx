"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Technical SEO FAQ — Figma node 722:16036.
 *
 * 15 verbatim Q&As. First row open by default; the rest collapsed.
 * Figma renders all 15 expanded — production limits to one for
 * digestibility.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "Why Do I Need Comprehensive Technical SEO Auditing Services?",
    answer:
      "Your website performance is a result of different variables working in unison. At WellsGroup, we perform comprehensive site audits for your technical SEO, paid campaign, conversion rate optimization (CRO), backlink profile, analytics and competition. In this way, we help you make business decisions backed by data and research.",
  },
  {
    question: "How Do Technical SEO Auditing Services Work?",
    answer:
      "A technical SEO audit is a comprehensive evaluation of your website's technical performance. It includes examining crawl errors, site speed, mobile usability, XML sitemaps, robots.txt files, structured data, HTTPS status and more. WellsGroup's technical SEO consulting experts leverage advanced tools to diagnose weaknesses and offer actionable recommendations. This process is foundational to optimizing your site for maximum search visibility.",
  },
  {
    question:
      "What's the Difference Between Technical SEO and On-Page SEO?",
    answer:
      "On-page SEO focuses on optimizing visible content, including keywords, meta tags, headers and internal links. In contrast, technical SEO services and SEO audits deal with the backend, ensuring your site can be accessed and interpreted by search engines. A technical SEO expert ensures your site's code, structure and speed support your overall strategy.",
  },
  {
    question: "Why Should I Hire a Technical SEO Expert?",
    answer:
      "Hiring a technical SEO expert ensures your website is professionally evaluated and optimized for both users and search engines. WellsGroup's technical SEO consultancy team brings years of experience with various platforms, knowledge of best practices and access to advanced tools. We uncover problems that are often missed, like indexing issues or poor site structure and resolve them to improve rankings and user experience.",
  },
  {
    question: "How Do Technical SEO Solutions Benefit eCommerce Websites?",
    answer:
      "eCommerce sites often face technical challenges like duplicate product pages or slow-loading images. Advanced technical SEO solutions for eCommerce focus on optimizing page speed, URL structure, internal linking, canonicalization and schema markup to ensure product pages are easily discovered and ranked. These significantly enhance the usability and search performance of your online store.",
  },
  {
    question:
      "How Long Does It Take to See Results From Advanced Technical SEO?",
    answer:
      "The results of optimizations depend on the specific technical SEO issues addressed and your website's current state. Simple fixes, such as broken link repairs or sitemap updates, may show improvements within days. Meanwhile, more complex changes such as site architecture restructuring or Core Web Vitals optimization may take several weeks to fully impact rankings. Our technical SEO strategies are designed to provide both quick wins and long-term improvements.",
  },
  {
    question: "What Technical SEO Issues Are Most Critical to Address First?",
    answer:
      "The most critical technical SEO issues typically include server errors preventing crawling, severe site speed problems, mobile usability failures and major indexation issues. Our technical SEO audit consultant team prioritizes fixes based on their potential impact on search visibility and user experience. We also prioritize Core Web Vitals improvements and HTTPS implementation if they are not already in place. Our technical SEO agency's systematic approach ensures foundational issues are resolved before moving to more advanced optimizations.",
  },
  {
    question: "How Does Mobile Optimization Fit Into Technical SEO Strategies?",
    answer:
      "Mobile optimization is integral, especially since Google's mobile-first indexing approach. Our technical search engine optimization services include responsive design optimization, mobile page speed enhancement and touch-friendly navigation improvements. We ensure your mobile site provides the same content and functionality as the desktop version while optimizing for smaller screens.",
  },
  {
    question: "How Often Do I Need Technical SEO Audits?",
    answer:
      "Regular SEO services and SEO audits are essential to maintaining performance and search visibility. A comprehensive audit is advised annually, with more frequent audits for competitive industries. Our skilled technical SEO audit consultant can help set a schedule and monitor ongoing performance metrics.",
  },
  {
    question:
      "Can Technical SEO Help My Website Recover From a Google Penalty?",
    answer:
      "Yes. If your site has been penalized due to issues like spammy links or technical misconfigurations, our technical SEO consultancy firm can perform a thorough audit to uncover the root causes. WellsGroup's technical SEO solutions include fixing redirects, cleaning up code, removing duplicate content and submitting reconsideration requests to Google.",
  },
  {
    question: "Does Technical SEO Affect My Site's User Experience?",
    answer:
      "Absolutely. Technical search engine optimization creates a smoother, more engaging experience for visitors, boosting time on site and supporting your overall SEO and CRO goals.",
  },
  {
    question:
      "What Makes WellsGroup a Reliable Technical SEO Services Agency?",
    answer:
      "Our technical SEO agency combines industry experience and a results-driven approach to deliver effective solutions. Our experts conduct deep audits, tailor strategies to your goals and stay ahead of search engine algorithm updates. Most importantly, our technical SEO services agency is dedicated to helping businesses across various industries achieve long-term growth.",
  },
  {
    question: "Do You Perform Backlink Analysis?",
    answer:
      "Yes. Our team performs backlink analyses to ensure you acquire incoming links from reputable and high-authority websites. We utilize various backlink data sources to identify your referring domains, check their site authority and determine the social share magnitude of the linking pages. Gain a better understanding of your website's online authority and search ranking capabilities with technical SEO for eCommerce and other platforms.",
  },
  {
    question: "Why Should I Partner With WellsGroup Technical SEO Company?",
    answer:
      "Our technical SEO company has partnered with thousands of companies across the U.S. to help improve their digital presence. By performing thorough SEO technical audits and implementing results-driven SEO strategies, we were able to identify and fix multiple recurring site issues.",
  },
  {
    question: "Do You Offer Other Services Besides Technical SEO?",
    answer:
      "Absolutely. We provide full-service SEO solutions designed to future-proof your website and drive higher close rates. We provide SEO services for eCommerce, Shopify, franchises, Amazon and local businesses. Our team removes anything that slows down your website performance, optimizes your page content and humanizes your brand to appeal to both search engines and online users.",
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

export function TechnicalSeoFaq() {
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
