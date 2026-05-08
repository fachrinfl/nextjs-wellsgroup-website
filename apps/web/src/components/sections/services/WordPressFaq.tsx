"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * WordPress Website Design FAQ — Figma node 646:19422.
 *
 * Same shell as the other service-page FAQs (cream-on-cream
 * `bg-[#f6f4f1] p-[80px]`, inner `w-[940px]`, `gap-[32px]`, `border-b`
 * row separators) so every service-page FAQ reads identically. Toggle
 * uses the shared `<ToggleIcon expanded />`. The Figma source renders
 * all 10 rows expanded by default; for production we open just the
 * first one so the page lands with one answer visible without the
 * section dominating the viewport.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Makes WordPress A Good Choice For My Website?",
    answer:
      "WordPress is a powerful, flexible and user-friendly content management system (CMS) that powers over 43.5% of all websites on the internet. It allows for full customization, supports thousands of themes and plugins and is designed with SEO in mind. Whether you're running a small business or a large eCommerce store, WordPress design and development services offer the scalability and performance you need, without the steep learning curve.",
  },
  {
    question: "Do You Create Custom WordPress Themes Or Use Pre-Built Templates?",
    answer:
      "WellsGroup offers both custom WordPress website development and premium template customization, depending on your specific needs and budget. For businesses requiring unique functionality or a completely original design, we create custom themes from scratch. For those looking for a faster, more cost-effective solution, our WordPress website development agency can customize premium themes to match your brand and requirements, ensuring a professional website that stands out from the competition.",
  },
  {
    question: "How Long Does It Typically Take To Complete A WordPress Website Project?",
    answer:
      "The timeline for our WordPress web design services varies depending on the complexity and scope of your project. During our initial consultation, we'll provide you with an estimate based on your specific needs and requirements.",
  },
  {
    question: "What Types Of Businesses Benefit Most From Your WordPress Web Design Services?",
    answer:
      "WellsGroup's custom WordPress design services are ideal for businesses of all sizes and industries — from startups and local service providers to large corporations. Our approach is tailored to meet each client's unique needs, ensuring the design, functionality and user experience align with your business goals and target audience.",
  },
  {
    question: "Will I Be Able To Edit And Manage My Website After It's Built?",
    answer:
      "Absolutely. One of WordPress's key benefits is its intuitive backend interface. Our WordPress website development company ensures your site is not only easy to use. We also provide training and support so you can manage content, add blog posts, update images and make other changes without needing to write code.",
  },
  {
    question: "Will My WordPress Website Be Mobile-Friendly?",
    answer:
      "Yes, every website our WordPress web designers build is fully responsive and mobile-optimized. This means your site will look and function seamlessly on all devices (i.e., smartphones, tablets, laptops and desktops), providing users with a consistent and user-friendly experience no matter how they access it.",
  },
  {
    question: "Do You Offer WordPress SEO Services?",
    answer:
      "Yes, our WordPress company integrates on-page SEO best practices into every WordPress build. This includes optimizing site structure, metadata, headings, image alt tags and URLs. We also offer ongoing WordPress SEO services to help your site rank higher in search engine results and drive more organic traffic over time.",
  },
  {
    question: "Can Your WordPress Web Designer Redesign My Existing Site?",
    answer:
      "Absolutely. Our WordPress web development agency offers redesign services to breathe new life into outdated or underperforming websites. Whether you need a visual refresh, improved user experience or better functionality, our WordPress developer can transform your current site into a high-performing digital asset.",
  },
  {
    question: "Can You Help Migrate My Existing Site To WordPress?",
    answer:
      "Yes, we can migrate websites to WordPress from various platforms, including Wix, Shopify and custom-built sites. Our WordPress website design company's migration process ensures minimal downtime, preserves your SEO rankings and maintains all your important content and functionality. We handle everything from content transfer to URL redirects, ensuring a smooth transition that won't impact your search engine visibility or user experience.",
  },
  {
    question: "Can You Integrate Third-Party Tools And Services With My WordPress Website?",
    answer:
      "Yes. We have extensive experience integrating WordPress websites with a wide variety of third-party services and tools. This includes CRM systems like Salesforce and HubSpot, email marketing platforms like Mailchimp and Constant Contact, social media platforms, analytics tools, payment gateways, booking systems and more. Our WordPress developer ensures these integrations work seamlessly with your website and enhance your overall business operations.",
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

export function WordPressFaq() {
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
            Find answers to common questions about our WordPress design
            services, approach, and how we build scalable digital systems
            tailored to your business.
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
