/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";
import Link from "next/link";

/**
 * Sub-services grid for the Search Engine Optimization parent page.
 * Mirrors `WebDesignSubServices` — same card chrome (white surface,
 * gradient hover title, focus ring) — but in a 4-col × 2-row layout
 * since this section has 8 sub-services rather than 5. Order
 * intentionally matches the navbar fly-out so users get the same
 * visual rhythm whether they discover sub-services through the menu
 * or by scrolling the parent page.
 */

type SubService = {
  label: string;
  href: string;
  description: string;
  iconSrc: string;
};

const subServices: readonly SubService[] = [
  {
    label: "Local Search Engine Optimization",
    href: "/services/search-engine-optimization/local-search-engine-optimization",
    description:
      "Win the customers at your doorstep — Google Business Profile, citations, and review systems engineered to dominate map results.",
    iconSrc: icons.contactLocationPin,
  },
  {
    label: "Technical SEO",
    href: "/services/search-engine-optimization/technical-seo",
    description:
      "The engineering layer — site speed, Core Web Vitals, schema, and crawlability so every other SEO investment compounds.",
    iconSrc: icons.wdSpeed,
  },
  {
    label: "AI SEO",
    href: "/services/search-engine-optimization/ai-seo",
    description:
      "Be the answer in ChatGPT, Gemini, Google AI Mode, and the next generation of generative search.",
    iconSrc: icons.aiSearch,
  },
  {
    label: "Franchise SEO",
    href: "/services/search-engine-optimization/franchise-seo",
    description:
      "Multi-location SEO architecture that keeps brand consistency tight while every location wins its local market.",
    iconSrc: icons.digitalMarketing,
  },
  {
    label: "Enterprise SEO",
    href: "/services/search-engine-optimization/enterprise-seo",
    description:
      "SEO systems built to survive site migrations, content sprawl, and multi-team execution at organizational scale.",
    iconSrc: icons.ecommerceMarketing,
  },
  {
    label: "Search Engine Optimization Audit",
    href: "/services/search-engine-optimization/search-engine-optimization-audit",
    description:
      "The diagnostic that comes before any meaningful investment — technical, on-page, off-page, and AI visibility surfaced as a prioritized roadmap.",
    iconSrc: icons.seo,
  },
  {
    label: "Franchise SEO Audit",
    href: "/services/search-engine-optimization/franchise-seo-audit",
    description:
      "Benchmark every location, surface inconsistencies, and identify the markets where targeted intervention produces the most growth.",
    iconSrc: icons.seo,
  },
  {
    label: "Enterprise SEO Audit",
    href: "/services/search-engine-optimization/enterprise-seo-audit",
    description:
      "Large-scale crawl, log file, and search-console analysis that surfaces the highest-leverage structural improvements for complex sites.",
    iconSrc: icons.seo,
  },
];

export function SeoSubServices() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col gap-[16px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
            Our SEO Sub-Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] max-w-[720px] w-full">
            Eight specialized practices under the Search Engine Optimization
            umbrella, each owned end-to-end and engineered for measurable,
            durable visibility.
          </p>
        </div>

        <ul className="grid grid-cols-4 gap-[24px] w-full">
          {subServices.map((service) => (
            <li key={service.label} className="flex">
              <Link
                href={service.href}
                className="group flex flex-1 flex-col gap-[16px] bg-white border border-[rgba(15,15,15,0.08)] p-[24px] rounded-[24px] transition-shadow hover:shadow-[0px_24px_48px_0px_rgba(25,28,30,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbfb]"
              >
                <div className="border border-[#0f0f0f] border-solid flex items-center justify-center rounded-[48px] shrink-0 size-[48px]">
                  <img
                    alt=""
                    aria-hidden="true"
                    src={service.iconSrc}
                    className="block size-[24px]"
                  />
                </div>
                <h3 className="font-display font-extrabold leading-[1.3] text-[20px] text-[#0f0f0f] group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#d735ff] group-hover:to-[#008adf] group-hover:text-transparent transition-colors">
                  {service.label}
                </h3>
                <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#333]">
                  {service.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
