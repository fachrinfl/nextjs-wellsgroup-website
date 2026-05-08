/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * What We Build content panel — Figma node 610:13933.
 *
 * Single white-island panel containing 3 stacked sub-sections per Figma:
 *  1. Core Categories of System Development — 2-column intro: looping
 *     motion-graphic video on the left + heading/body on the right.
 *  2. 7-row numbered list of system categories (Enterprise Web Platforms
 *     through BPO & Communication Infrastructure) with `border-b
 *     border-[#a0a7b8]` hairlines.
 *  3. The Purpose Behind the Build — 2-column heading + body+CTA.
 *
 * Outer panel: `bg-[#fbfbfb] py-[100px] rounded-[64px] gap-[100px]`
 * (all 4 corners rounded — discrete light island).
 *
 * Each row in the 7-list:
 *  - Number column fixed `w-[300px] h-[48px]` (a leading gutter, not a
 *    tight number container) — 48px Inter Bold `#333` absolute-positioned
 *  - Icon + title column `flex-[1_0_0]` containing 64×64 outlined circle
 *    + 20px Manrope ExtraBold `#0f0f0f` title
 *  - Description column `flex-[1_0_0]` — 16px Inter Regular `#333`
 *  - All 7 rows have a bottom hairline (including the last)
 */

type Category = {
  number: "01" | "02" | "03" | "04" | "05" | "06" | "07";
  title: string;
  description: string;
  iconSrc: string;
};

const categories: Category[] = [
  {
    number: "01",
    title: "Enterprise Web Platforms",
    description:
      "We build high-traffic websites and web-based platforms focused on speed, SEO-ready architecture, and structural integrity.",
    iconSrc: icons.wbEnterpriseWeb,
  },
  {
    number: "02",
    title: "Operational Web Applications",
    description:
      "Custom SaaS products and web apps designed to handle complex workflows and high volumes of data.",
    iconSrc: icons.wbOperationalWeb,
  },
  {
    number: "03",
    title: "Mobile Systems (iOS & Android)",
    description:
      "Applications designed for stability and real-world usage patterns, deeply integrated with backend databases. ",
    iconSrc: icons.wbMobile,
  },
  {
    number: "04",
    title: "Custom Business Logic",
    description:
      "Tailored software solutions built to solve specific operational bottlenecks that off-the-shelf tools cannot address. ",
    iconSrc: icons.wbCustomLogic,
  },
  {
    number: "05",
    title: "CRM & ERP Infrastructure",
    description:
      "Centralized systems for managing leads, customers, and resources as operational tools rather than simple databases. ",
    iconSrc: icons.wbCrmErp,
  },
  {
    number: "06",
    title: "Automation Frameworks",
    description:
      "Systems that reduce manual data entry and connect disconnected software via secure API layers. ",
    iconSrc: icons.wbAutomation,
  },
  {
    number: "07",
    title: "BPO & Communication Infrastructure",
    description:
      "System-driven call center and BPO setups integrated with real-time reporting and CRM workflows.",
    iconSrc: icons.wbBpo,
  },
];

function CategoryRow({ category }: { category: Category }) {
  return (
    <div className="border-b border-[#a0a7b8] border-solid flex gap-[48px] items-center pb-[24px] relative shrink-0 w-full">
      {/* Number — wide leading gutter (300px) per Figma */}
      <div className="h-[48px] relative shrink-0 w-[300px]">
        <p className="absolute font-sans font-bold leading-[48px] left-0 text-[#333] text-[48px] top-0 whitespace-nowrap">
          {category.number}
        </p>
      </div>

      {/* Icon + title */}
      <div className="flex flex-[1_0_0] gap-[12px] items-start min-w-px relative">
        <div className="flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative">
          <div className="flex gap-[24px] items-center relative shrink-0 w-full">
            <div className="border border-[#0f0f0f] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
              <div className="relative size-[24px]">
                <img
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 block max-w-none size-full"
                  src={category.iconSrc}
                />
              </div>
            </div>
            <p className="flex-[1_0_0] font-display font-extrabold leading-[28px] min-w-px relative text-[20px] text-[#0f0f0f]">
              {category.title}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="flex flex-[1_0_0] flex-col items-start min-w-px relative">
        <p className="font-sans font-normal leading-[1.6] relative text-[16px] text-[#333] w-full">
          {category.description}
        </p>
      </div>
    </div>
  );
}

export function WhatWeBuildContent() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center py-[100px] rounded-[64px] w-full">
      {/* 1. Core Categories of System Development — image left + content right */}
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* Left — looping motion-graphic video */}
        <div className="flex flex-1 flex-col gap-[32px] h-[400px] items-start min-w-0 relative">
          <div className="h-[400px] overflow-hidden relative rounded-bl-[48px] rounded-tr-[48px] shrink-0 w-full">
            <video
              className="absolute inset-0 size-full object-cover pointer-events-none"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/videos/what-we-build-bg.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Right — heading + body */}
        <div className="flex flex-1 flex-col gap-[32px] items-start justify-center min-w-px relative">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
                Core Categories of System Development
              </h2>
            </div>
            <div className="flex flex-col items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                Our work is divided into specialized development areas
                engineered for performance, scalability, and reliability. Each
                category is designed to integrate seamlessly into a broader
                ecosystem, ensuring that platforms, applications, and
                infrastructures not only meet immediate needs but also adapt
                to future demands. By combining technical precision with
                systems thinking, WellsGroup delivers solutions that
                strengthen digital operations and create sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 7-row numbered list */}
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start justify-center w-full">
          {categories.map((category) => (
            <CategoryRow key={category.number} category={category} />
          ))}
        </div>
      </div>

      {/* 3. The Purpose Behind the Build */}
      <div className="flex flex-col items-start max-w-[1280px] w-full">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col items-start max-w-[672px]">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
                {"The Purpose Behind the Build "}
              </h2>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <div className="flex flex-col gap-[16px] items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                We build for durability. Every platform we deliver is
                engineered to be maintained and operated over a multi-year
                lifecycle. This means we prioritize clean code, modular
                architecture, and secure data handling from the first day of
                development.
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                {`At WellsGroup, we do not build for the sake of the technology itself. We build to ensure that your business has a reliable foundation for execution. By creating systems that work together, we help organizations achieve higher visibility, better accuracy, and sustainable growth.`}
              </p>
            </div>
            <button
              type="button"
              className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Get My Free Proposal
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
