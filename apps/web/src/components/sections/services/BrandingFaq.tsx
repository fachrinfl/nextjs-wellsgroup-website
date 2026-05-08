"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Branding Services FAQ — Figma node 612:23676 / 235:3256.
 *
 * Same shell as `WebDesignFaq` (cream-on-cream `bg-[#f6f4f1] p-[80px]`,
 * inner `w-[940px]`, `gap-[32px]`, `border-b` row separators) so the
 * two service pages read identically. Toggle uses the shared
 * `<ToggleIcon expanded />`. The first row is open by default in the
 * Figma export — we mirror that initial state so the page lands with
 * an answer already visible (matches user testing where empty
 * accordions read like nothing happened).
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question:
      "What Are Brand Strategy Services and Why Are They Important?",
    answer:
      "Brand strategy services focus on developing a comprehensive long-term plan for positioning your business effectively in the market. These services include analyzing customer behavior, competitor positioning, and industry trends to create a blueprint for brand growth. A strong strategy ensures your messaging and voice align with your long-term goals.",
  },
  {
    question:
      "How Does Working With a Branding Services Agency Differ From Hiring Freelancers?",
    answer:
      "A branding services agency provides an integrated team of strategists, designers and marketers who collaborate to create a cohesive identity. An agency manages every stage of branding, from research to execution, which results in a more unified and professional brand experience.",
  },
  {
    question: "What Does a Brand Services Agency Typically Offer Beyond Design?",
    answer:
      "A brand services agency offers more than visual design. It handles research, positioning, naming, voice development and even brand audits. These services ensure your brand communicates effectively at every customer touchpoint, not just through logos or colors.",
  },
  {
    question:
      "Why Should I Consider an Online Branding Company Instead of Traditional Options?",
    answer:
      "An online branding company specializes in building digital-first identities. They understand the nuances of search visibility, social media presence and online reputation, making them well-suited for businesses that want to stand out in a competitive digital marketplace.",
  },
  {
    question: "What Is Included in Professional Brand Design Services?",
    answer:
      "Design services cover the creation of logos, typography systems, color palettes, iconography and graphic templates. These elements ensure that your brand appears consistent across all websites, packaging, print materials and digital platforms.",
  },
  {
    question:
      "How Do Creative Branding Services Help Businesses Attract Customers?",
    answer:
      "Creative branding emphasizes innovative storytelling and distinctive messaging techniques. They combine design with imagination to craft brand experiences that capture attention and build emotional connections with audiences.",
  },
  {
    question:
      "What Are Brand Identity Services and How Do They Differ From Strategy?",
    answer:
      "Brand identity services develop the tangible elements customers interact with, such as logos, colors, photography and style guidelines. While strategy defines what the brand represents, identity services translate those values into visual and verbal cues that people recognize instantly.",
  },
  {
    question: "When Should a Company Work With a Corporate Branding Agency?",
    answer:
      "A corporate branding firm is best suited for mid-sized and large organizations that need to manage multiple departments, products or sub-brands. They specialize in creating guidelines that maintain consistency across complex organizational structures.",
  },
  {
    question: "What's the Role of Marketing and Branding Services Together?",
    answer:
      "Marketing and branding solutions work hand in hand. Branding defines your identity, while marketing communicates it to the world. Together, they build awareness and drive growth by ensuring consistent messaging across customer interactions.",
  },
  {
    question: "How Do Brand Marketing Services Improve Customer Loyalty?",
    answer:
      "Branding services focus on reinforcing your brand promise through campaigns and customer interactions. By consistently demonstrating value and aligning with customer expectations, these services foster loyalty and increase lifetime value.",
  },
  {
    question: "What Are Digital Branding Solutions and How Are They Applied?",
    answer:
      "Digital branding includes online reputation management, social media asset creation, website branding and SEO-focused content design. These ensure your brand thrives in digital spaces where most consumer interactions now happen.",
  },
  {
    question:
      "Why Are Branding Services for Small Businesses Especially Valuable?",
    answer:
      "Branding services help level the playing field. They provide affordable, tailored packages that give smaller companies professional logos, messaging frameworks and consistent design to compete with larger competitors.",
  },
  {
    question:
      "How Do Branding Development Services Support Long-Term Growth?",
    answer:
      "Branding development focuses on evolution rather than one-time design. They track customer feedback, industry changes and new trends to adapt and refine your identity over time, keeping your brand fresh and relevant.",
  },
  {
    question: "What Is the Scope of Branding Agency Services?",
    answer:
      "Branding agency services typically include market research, strategy, design, brand messaging, rebranding, style guide creation and campaign integration. Agencies can tailor their services to match a business's goals, whether launching a new identity or refreshing an existing one.",
  },
  {
    question: "How Does a Business Branding Company Support Entrepreneurs?",
    answer:
      "A company helps entrepreneurs build recognition and credibility. They provide tools such as logo kits, social media assets and website branding that make startups look polished and trustworthy from the beginning.",
  },
  {
    question:
      "What Are Local Business Branding Services and Who Benefits Most?",
    answer:
      "Local business branding is designed for companies targeting community-based customers. They emphasize location-driven messaging, local SEO and community-focused design to build strong neighborhood recognition.",
  },
  {
    question:
      "What Types of Branding Solutions for Businesses Are Available Today?",
    answer:
      "Branding solutions range from rebranding packages and corporate identity design to niche-focused offerings, including eCommerce branding, digital asset creation and social media identity kits. These solutions enable companies to tailor their branding to their specific industry and growth stage.",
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

export function BrandingFaq() {
  // First question opens by default per the Figma export — every other
  // row stays closed until clicked. Multi-open semantics, like
  // `WebDesignFaq` (each row toggles independently).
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
