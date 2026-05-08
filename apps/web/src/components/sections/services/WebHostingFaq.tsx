"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Web Hosting FAQ — Figma node 647:27102 (page) / 239:10541 (full
 * standalone with all answers visible).
 *
 * Same shell as the other service-page FAQs. 14 verbatim Q&As pulled
 * from the standalone FAQ node so every answer is real copy, not a
 * placeholder. First row open by default; the rest collapsed.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Makes WellsGroup Different From Other Hosting Providers?",
    answer:
      "WellsGroup stands out as a website hosting company by offering high uptime, lightning-fast load speeds, enhanced security and free malware removal. We combine website WordPress hosting with ongoing technical support and deliver seamless digital marketing integration to maximize your digital presence.",
  },
  {
    question: "Do You Offer Affordable Hosting Options?",
    answer:
      "Absolutely. WellsGroup provides affordable website hosting plans for small businesses and enterprises, ensuring clients get maximum value without compromising performance or security.",
  },
  {
    question: "What Security Features Are Included In Your Hosting Services?",
    answer:
      "Our web hosting site solutions include robust security measures such as regular malware scanning, free malware removal, SSL certificates, DDoS protection and proactive threat monitoring. As a trusted website hosting provider, we maintain regular backups, implement disaster recovery plans and provide 24/7 security monitoring to protect your business data.",
  },
  {
    question: "Can WellsGroup Handle High-Traffic Websites?",
    answer:
      "Absolutely. Our website hosting company offers scalable solutions for high-traffic websites. These include traffic monitoring, bandwidth optimization and the ability to upgrade resources as needed. We also provide dedicated hosting options and cloud solutions for websites requiring enhanced performance and reliability.",
  },
  {
    question: "What Types Of Businesses Benefit Most From WellsGroup Hosting?",
    answer:
      "Our hosting services are ideal for startups, eCommerce stores, large organizations and virtually any business from across industries. We offer the best small business website hosting as well as enterprise-level solutions.",
  },
  {
    question: "Can WellsGroup Migrate My WordPress Site?",
    answer:
      "Absolutely. To provide the best website hosting for WordPress, we offer free migration for up to the first three hours. This ensures a smooth and secure transition with no downtime.",
  },
  {
    question: "What's The Best Hosting For Small Businesses?",
    answer:
      "The best website hosting for small business entities includes essential features, such as SSL certificates, malware protection and 24/7 support. We offers all of these services with flexible packages that can be tailored to your business needs.",
  },
  {
    question: "What Backup And Recovery Options Do You Provide?",
    answer:
      "As a reliable website hosting provider, we maintains regular data backups and implements comprehensive disaster recovery plans. Our website WordPress hosting services include automated backup systems, quick restore capabilities and proactive measures to minimize downtime during emergencies, ensuring your business data remains protected and accessible.",
  },
  {
    question: "Do You Include Maintenance With Hosting?",
    answer:
      "Yes. Our managed website service includes regular updates, performance optimization, plugin management and ongoing technical maintenance to keep your site running smoothly.",
  },
  {
    question: "What Happens If I Outgrow My Current Plan?",
    answer:
      "WellsGroup makes scaling effortless. As a websites hosting specialist, we'll upgrade your resources seamlessly without downtime or data loss as your traffic and storage needs increase.",
  },
  {
    question: "Can I Host Multiple Websites Under One Account?",
    answer:
      "Yes. Our hosting services for websites support multiple domains, making it cost-effective to manage several sites from a single dashboard with centralized billing.",
  },
  {
    question: "Can You Help Optimize My Existing WordPress Site?",
    answer:
      "Yes. Beyond hosting web site infrastructure, we offer performance audits, speed optimization, database cleanup and recommendations to improve user experience.",
  },
  {
    question: "Do You Support eCommerce Platforms Like WooCommerce?",
    answer:
      "WellsGroup's website hosting for WordPress fully supports WooCommerce and other eCommerce solutions with optimized configurations for transaction security and performance.",
  },
  {
    question: "Is There A Contract Or Can I Cancel Anytime?",
    answer:
      "WellsGroup's websites hosting services offer flexible terms. You can upgrade, downgrade or cancel your online web hosting services with appropriate notice. No long-term lock-ins required.",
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

export function WebHostingFaq() {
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
