/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Unified Ecosystem Architecture — Figma node 601:5079.
 *
 * Pixel-perfect against Figma:
 *  - Outer: `bg-[#0f0f0f] py-[100px]` (no horizontal padding — page
 *    pattern), with a soft brand-gradient blur orb peeking in from
 *    below the section
 *  - Inner: `gap-[48px] items-center max-w-[1280px]`
 *  - Heading group: `gap-[24px] items-center`
 *  - H2: 36px Manrope ExtraBold, centered, `h-[40px]`, with the
 *    Figma-specified two-layer text-shadow (warm orange glow + soft
 *    black drop)
 *  - Sub copy: 16px Inter Regular tertiary text, `h-[48px] w-[672px]`
 *    wrapper / `w-[650.2px]` inner, with explicit `<br>` for the line
 *    break per Figma
 *  - Pillars row: `flex gap-[48px] items-start` with each pillar at
 *    `flex-[1_0_0] gap-[16px] items-start min-w-px`
 *  - Each pillar: 64×64 bordered circle (`border border-[#a0a7b8]
 *    rounded-[64px]`) with the gradient SVG icon at its native size
 *    inside, then 20px Manrope ExtraBold title (left-aligned), then
 *    16px Inter Regular tertiary description
 *  - Bottom CTA: gradient pill, `Book a System Consultation`
 *
 * Icons (gradient-tinted SVGs from `/temp`):
 *  - Software Development → fluent:code-block-32-regular (24×24)
 *  - Business Systems → distributed-network glyph (25×24)
 *  - Digital Growth → arrow-growth-svgrepo (24×24)
 *  - BPO Operations → bars/audio-levels (24×24)
 */

type Pillar = {
  title: string;
  description: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
};

const pillars: Pillar[] = [
  {
    title: "Software Development",
    description:
      "We engineer scalable, secure applications built on clean code standards. Every product is designed for uptime, modularity, and long-term maintainability — ensuring your systems perform reliably under real-world pressure.",
    iconSrc: icons.ecosystemSoftwareDevelopment,
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    title: "Business Systems",
    description:
      "We implement CRM, ERP, and workflow automation platforms that unify operations. Our systems-first approach eliminates bottlenecks and creates a single source of truth across your organization.",
    iconSrc: icons.ecosystemBusinessSystems,
    iconWidth: 25,
    iconHeight: 24,
  },
  {
    title: "Digital Growth",
    description:
      "We integrate AI-driven SEO, analytics, and marketing automation to accelerate visibility and customer acquisition. Growth strategies are tied directly to system performance, ensuring measurable outcomes.",
    iconSrc: icons.ecosystemDigitalGrowth,
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    title: "BPO Operations",
    description:
      "We provide managed call center and support services fully integrated with your digital infrastructure. Every customer interaction is logged, tracked, and actionable — powering high-performance sales and service teams.",
    iconSrc: icons.ecosystemBpoOperations,
    iconWidth: 24,
    iconHeight: 24,
  },
];

function PillarColumn({ pillar }: { pillar: Pillar }) {
  return (
    <div className="flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative">
      <div className="border border-[#a0a7b8] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
        <img
          alt=""
          aria-hidden="true"
          src={pillar.iconSrc}
          width={pillar.iconWidth}
          height={pillar.iconHeight}
          className="block"
          style={{
            width: `${pillar.iconWidth}px`,
            height: `${pillar.iconHeight}px`,
          }}
        />
      </div>
      {/* Title — wrapper has `items-center` per Figma but the inner
          `<p>` is `w-full` with default left text-align, so titles
          render flush-left within the column. */}
      <div className="flex flex-col items-center relative w-full">
        <p className="font-display font-extrabold leading-[28px] relative text-[20px] text-white w-full">
          {pillar.title}
        </p>
      </div>
      <div className="flex flex-col items-start relative w-full">
        <p className="font-sans font-normal leading-[1.6] relative text-[16px] text-[#a0a7b8] w-full">
          {pillar.description}
        </p>
      </div>
    </div>
  );
}

export function UnifiedEcosystem() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center py-[100px] relative overflow-hidden w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] relative w-full">
        {/* Heading + sub copy */}
        <div className="flex flex-col gap-[24px] items-center relative w-full">
          <div className="flex flex-col items-center relative w-full">
            <h2
              className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              Unified Ecosystem Architecture
            </h2>
          </div>
          <div className="flex flex-col h-[48px] items-center relative w-[672px]">
            <p className="font-sans font-normal h-[48px] leading-[1.6] relative text-[16px] text-center text-[#a0a7b8] w-[650.2px] whitespace-pre-wrap">
              {`Four core segments operating as a single, high-performance environment for `}
              <br aria-hidden="true" />
              end-to-end operational excellence.
            </p>
          </div>
        </div>

        {/* 4 pillar columns */}
        <div className="flex gap-[48px] items-start relative w-full">
          {pillars.map((pillar) => (
            <PillarColumn key={pillar.title} pillar={pillar} />
          ))}
        </div>

        {/* CTA button */}
        <button
          type="button"
          className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] relative rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Book a System Consultation
          </span>
        </button>
      </div>

      {/* Decorative brand-gradient blur orb at the bottom — Figma
          places it at `top-[731px]` in an ~806px-tall section, which
          equals positioning its bottom edge 212px below the section's
          bottom (so most of the 287px-tall orb sits beneath the
          panel and ~75px peeks in to softly tint the bottom edge). */}
      <div
        aria-hidden="true"
        className="absolute bg-gradient-to-r blur-[150px] bottom-[-212px] from-[#d735ff] h-[287px] left-1/2 -translate-x-1/2 to-[#008adf] w-[641px] pointer-events-none"
      />
    </div>
  );
}
