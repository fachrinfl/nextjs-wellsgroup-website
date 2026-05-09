"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Search Engine Optimization FAQ — Figma node 674:31187 (page) /
 * 259:3624 (standalone with all answers visible).
 *
 * 7 verbatim Q&As. First row open by default.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is SEO And Why Is It Essential?",
    answer:
      "Search engine optimization is more commonly known by its acronym SEO. Optimization is the basis of all SEO practices. Once your brand's presence (website, content and social media platforms) is optimized across the internet, you increase its online visibility. Your website will find its way to the first page of the search engine results pages (SERPs). Your online customers will find your business much quicker, too.",
  },
  {
    question: "How Does SEO Work For Enterprises?",
    answer:
      "SEO is the practice of making changes to your online presence, particularly your website, making it more attractive to search engines like Google and Bing. Search engines crawl (or scan) your website to understand what it is about. The best SEO practices make sure it is easy for search engines to understand your website. Professional search engine optimization increases the quantity of organic website traffic and the quality of your site visitors at no additional cost. It doesn't include any paid media or placement and it excludes direct traffic. With a robust SEO strategy implemented on your website, Google will identify it as an authority site and point users in your site's direction.",
  },
  {
    question: "What Is AI SEO And How Does It Differ?",
    answer:
      "AI SEO (also called generative engine optimization or GEO) is the process of optimizing your website for AI-driven search experiences on platforms like ChatGPT, Gemini, Google AI Mode and AI Overviews. Unlike traditional SEO, which mainly focuses on ranking for keywords, AI SEO aims to make your brand discoverable, trusted and prominently featured within AI-generated answers.",
  },
  {
    question: "Do I Need Different SEO Strategies For Different Search Engines?",
    answer:
      "There are subtle differences between the various search engines. However, you can usually focus on Google in your SEO strategy, since most of your target market will make use of this leading search engine. Also, the majority of organic traffic is from Google.",
  },
  {
    question: "How Long Does SEO Take To Deliver Results?",
    answer:
      "This is entirely dependent on your goals and the search campaign tactics you employ. Most SEO experts estimate that it will take four to six months before you begin to see results from your SEO optimization tactics. Bear in mind that this is when you begin to see the results, not when you achieve your identified goals.",
  },
  {
    question: "Is SEO Better Than Paid Advertising?",
    answer:
      "SEO and pay-per-click or other paid media options work together to boost your website and position your brand as an authority in your industry or niche. SEO often gives you a far better return on your investment in comparison to paid media options. That's not to say that website SEO services are cheap and easy; it takes a fair amount of time and resources to get it right but its long-term rewards are immense and sustainable. Most times, SEO and paid advertising will work together to provide the best results.",
  },
  {
    question: "What Are SEO Best Practices In 2026?",
    answer:
      "SEO is a multifaceted practice that requires many different actions to be taken on a website for it to be optimized for search. Many people correlate SEO with high-quality content as search algorithms have highlighted content as an important ranking factor. Algorithms are looking for content that answers the users' search intent. If your content speaks directly to your audience, your website will be served up to users by Google. But content alone isn't good SEO practice. You need links from authoritative external sites pointing to your site in the form of a backlink and these external sites need to have a good domain authority score. Also, best practice entails full-blown on-page optimization which means optimizing your meta content, images and tags. And then, consider the technical aspect of SEO. Does your website have great architecture? How's the User Experience (UX)? Is it easily navigable? And have you made sure to link your pages internally?",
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

export function SeoFaq() {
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
