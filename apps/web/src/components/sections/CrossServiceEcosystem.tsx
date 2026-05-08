"use client";
/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";
import { Fragment, useState } from "react";

/**
 * Our Core Service Ecosystem — Figma node 538:5610.
 *
 * Light cream-leaning panel that opens with rounded TOP corners only
 * (`rounded-tl-[64px] rounded-tr-[64px]`), then a centered heading +
 * subhead and a 3-card horizontal carousel with prev/next arrow
 * buttons placed BETWEEN the visible cards. CTA "Book a System
 * Consultation" (dark pill) sits beneath the carousel and ends flush
 * at the panel's bottom edge — the next section's `pt-[100px]`
 * provides the 100px gap to whatever comes next on the page.
 *
 * Pixel-perfect details per Figma:
 *  - Outer `bg-[#fbfbfb] pt-[100px] rounded-tl-[64px] rounded-tr-[64px]`
 *    (NO bottom padding; CTA sits flush at the bottom)
 *  - Stack `gap-[48px]` (heading group → carousel → CTA)
 *  - Heading group `gap-[24px] items-center max-w-[672px]`:
 *    * H2 `Manrope ExtraBold 36/1.2 #0f0f0f` centered
 *    * Sub copy `Inter Regular 16/1.6 #333` centered
 *  - Carousel row `flex gap-[24px] items-center justify-center
 *    overflow-clip`, three `w-[696px]` cards with arrow buttons
 *    inserted between them
 *  - Card `bg-[#333] p-[49px] rounded-[32px] gap-[12px]
 *    drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]`, title `Manrope
 *    ExtraBold 20/28` white, body `Inter Regular 16/1.6 #a0a7b8`,
 *    avatar `size-[84px] rounded-[48px]` 1px `#a0a7b8` border
 *  - Arrow `size-[48px] rounded-[48px] border-2 #d735ff` with 24×24
 *    glyph; prev variant flipped via `-scale-y-100 rotate-180`
 *  - CTA: dark pill `bg-[#0f0f0f] px-[32px] py-[20px] rounded-[100px]`,
 *    label `Inter SemiBold 16/1.6` white "Book a System Consultation"
 *
 * Icons are single-file gradient SVGs sourced from `temp/` and exposed
 * via `lib/icons.ts` (e.g. `icons.digitalMarketing`,
 * `icons.webDesign`). The helper renders a 48×48 image inside the 84px
 * circle outline; the SEO icon is drawn at 24×24 per Figma to match
 * its smaller intrinsic size in the export.
 */

type Service = {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  /** Inner glyph size inside the 84px circle. Defaults to 48px. */
  iconSize?: number;
};

const services: Service[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "We design integrated strategies that connect technology with marketing execution, driving measurable visibility and customer engagement.",
    iconSrc: icons.digitalMarketing,
  },
  {
    id: "web-design-development",
    title: "Web Design & Development",
    description:
      "We craft high‑performance websites and platforms with secure, modular architecture, ensuring seamless long‑term operation and brand consistency.",
    iconSrc: icons.webDesign,
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    description:
      "We engineer SEO systems that combine technical precision with AI‑driven visibility, ensuring your brand ranks in both traditional and generative search.",
    iconSrc: icons.seo,
    iconSize: 24,
  },
  {
    id: "ppc",
    title: "Pay Per Click Marketing",
    description:
      "We manage PPC campaigns across Google, YouTube, and programmatic channels, optimizing spend for maximum qualified traffic and ROI.",
    iconSrc: icons.ppcClick,
  },
  {
    id: "ai-search",
    title: "AI & Search Visibility",
    description:
      "We specialize in AI SEO, LLM optimization, and visibility tracking, helping businesses dominate AI‑powered search environments like ChatGPT and Gemini.",
    iconSrc: icons.aiSearchLine,
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "We build and manage social ecosystems that strengthen brand presence, foster engagement, and align with your growth objectives.",
    iconSrc: icons.socialMediaMarketing,
    iconSize: 40,
  },
  {
    id: "social-media-advertising",
    title: "Social Media Advertising",
    description:
      "We run targeted ad campaigns across Facebook, LinkedIn, Twitter, and Instagram, converting attention into measurable business outcomes.",
    iconSrc: icons.socialMediaAdvertising,
    iconSize: 40,
  },
  {
    id: "link-building",
    title: "Link Building",
    description:
      "We execute digital PR outreach and authoritative link strategies that boost domain authority and strengthen long‑term search performance.",
    iconSrc: icons.linkBuilding,
    iconSize: 40,
  },
  {
    id: "ecommerce-marketing",
    title: "eCommerce Marketing",
    description:
      "We optimize eCommerce platforms with SEO, PPC, and custom storefront design, ensuring scalable growth and seamless customer journeys.",
    iconSrc: icons.ecommerceMarketing,
    iconSize: 40,
  },
];

function ServiceCard({ service }: { service: Service }) {
  const size = service.iconSize ?? 48;
  return (
    <div className="bg-[#333] border border-transparent flex gap-[12px] items-start justify-end p-[49px] rounded-[32px] shrink-0 w-[696px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="flex-1 min-w-px relative">
        <div className="flex flex-1 flex-col gap-[16px] items-start min-w-px">
          <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-white w-full">
            {service.title}
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
            {service.description}
          </p>
        </div>
      </div>
      <div className="border border-[#a0a7b8] border-solid rounded-[48px] shrink-0 size-[84px] grid place-items-center">
        <img
          alt=""
          aria-hidden="true"
          src={service.iconSrc}
          width={size}
          height={size}
          className="block"
          style={{ width: `${size}px`, height: `${size}px` }}
        />
      </div>
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  const flipped = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={flipped ? "Show previous services" : "Show next services"}
      className="flex items-center justify-center shrink-0 rounded-[48px] cursor-pointer transition-opacity disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2"
    >
      <div className={flipped ? "-scale-y-100 rotate-180" : ""}>
        <div className="border-2 border-[#d735ff] border-solid flex items-center justify-center rounded-[48px] size-[48px]">
          <img
            alt=""
            aria-hidden="true"
            src={icons.arrowRight}
            width={24}
            height={24}
            className="block size-[24px]"
          />
        </div>
      </div>
    </button>
  );
}

const VISIBLE_COUNT = 3;

export function CrossServiceEcosystem() {
  const [startIndex, setStartIndex] = useState(0);
  const maxIndex = Math.max(0, services.length - VISIBLE_COUNT);
  const canPrev = startIndex > 0;
  const canNext = startIndex < maxIndex;
  const visible = services.slice(startIndex, startIndex + VISIBLE_COUNT);

  const handlePrev = () => setStartIndex((s) => Math.max(0, s - 1));
  const handleNext = () => setStartIndex((s) => Math.min(maxIndex, s + 1));

  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center pt-[100px] rounded-tl-[64px] rounded-tr-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center w-full">
        {/* Heading */}
        <div className="flex flex-col gap-[24px] items-center max-w-[672px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            Our Core Service Ecosystem
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[#333] text-[16px] text-center w-full">
            We provide end‑to‑end technology and digital marketing services
            structured around long‑term ownership, scalability, and measurable
            growth.
          </p>
        </div>

        {/* 3-card carousel with prev/next arrows BETWEEN visible cards */}
        <div
          className="flex gap-[24px] items-center justify-center overflow-clip w-full"
          aria-live="polite"
        >
          {visible.map((card, i) => (
            <Fragment key={card.id}>
              <ServiceCard service={card} />
              {i === 0 && (
                <ArrowButton
                  direction="prev"
                  onClick={handlePrev}
                  disabled={!canPrev}
                />
              )}
              {i === 1 && (
                <ArrowButton
                  direction="next"
                  onClick={handleNext}
                  disabled={!canNext}
                />
              )}
            </Fragment>
          ))}
        </div>

        {/* CTA — dark pill per Figma 538:5610 */}
        <button
          type="button"
          className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Book a System Consultation
          </span>
        </button>
      </div>
    </div>
  );
}
