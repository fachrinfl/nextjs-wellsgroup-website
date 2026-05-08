/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Key Sectors of Operation — Figma node 600:16755.
 *
 * NOT an accordion: per Figma every row is visible at once with its
 * description on the right. Each row is a 3-column flex layout:
 *   [number, w-[300px]]  [icon + title, flex-[1_0_0]]  [description, flex-[1_0_0]]
 * with a `border-b border-[#a0a7b8]` hairline beneath each row.
 *
 * Section pixel-perfect:
 *  - Outer: `bg-[#fbfbfb] py-[100px] rounded-[64px]` (all 4 corners
 *    rounded — sits as a discrete light island on the page)
 *  - Inner: `gap-[48px] items-center max-w-[1280px]`
 *  - Heading: 36px Manrope ExtraBold `#0f0f0f`, centered, `h-[40px]`
 *  - Sub copy: 16px Inter Regular `#333`, centered
 *  - Number: `w-[300px] h-[48px]` with absolute-positioned 48px Inter
 *    Bold `#333` (NOT tertiary gray — dark per Figma)
 *  - Icon circle: 64×64 with `border border-[#0f0f0f]` (dark border,
 *    not the gray used in Standards of Execution); each gradient SVG
 *    rendered at its native size
 *  - Title: 20px Manrope ExtraBold `#0f0f0f` leading-[28px]
 *  - Description: 16px Inter Regular `#333` leading-[1.6]
 *  - Bottom CTA: black pill, `Get My Free Proposal`
 *
 * Icons (gradient-tinted SVGs from `/temp`):
 *  01 Transportation → truck (24×17)
 *  02 SaaS → cloud (24×17)
 *  03 Media → clapboard/edit (24×20)
 *  04 Professional Services → briefcase (25×24)
 *  05 Education → graduation cap (24×19)
 */

type Sector = {
  number: string;
  title: string;
  description: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
};

const sectors: Sector[] = [
  {
    number: "01",
    title: "Transportation and Logistics",
    description:
      "We build and operate systems for dispatching, real-time fleet tracking, and automated lead management. Our BPO call center operations integrate directly with these systems to handle driver and customer communication seamlessly. ",
    iconSrc: icons.sectorsTransportation,
    iconWidth: 24,
    iconHeight: 17,
  },
  {
    number: "02",
    title: "SaaS and Digital Products",
    description:
      "For technology companies, we engineer the scalable infrastructure and API layers needed to support multi-tenant platforms. We ensure data integrity and high availability for products where performance is the business.",
    iconSrc: icons.sectorsSaas,
    iconWidth: 24,
    iconHeight: 17,
  },
  {
    number: "03",
    title: "Media and Content Platforms",
    description:
      "We design systems that manage large-scale content production, automated distribution, and advanced analytics tracking to ensure visibility in AI-driven search environments. ",
    iconSrc: icons.sectorsMedia,
    iconWidth: 24,
    iconHeight: 20,
  },
  {
    number: "04",
    title: "Professional Services and BPO",
    description:
      "We provide the underlying CRM, telephony, and workflow automation systems that power high-performance sales and support teams, ensuring every customer interaction is logged and actionable. ",
    iconSrc: icons.sectorsProfessionalServices,
    iconWidth: 25,
    iconHeight: 24,
  },
  {
    number: "05",
    title: "Education and Online Marketplaces",
    description:
      "We build secure, high-capacity platforms that require robust user management, payment integrations, and stable multichannel support (Chat, Email, Phone). ",
    iconSrc: icons.sectorsEducation,
    iconWidth: 24,
    iconHeight: 19,
  },
];

function SectorRow({ sector }: { sector: Sector }) {
  return (
    <div className="border-b border-[#a0a7b8] border-solid flex gap-[48px] items-center pb-[24px] relative shrink-0 w-full">
      {/* Number column — fixed 300px wide per Figma */}
      <div className="h-[48px] relative shrink-0 w-[300px]">
        <p className="absolute font-sans font-bold leading-[48px] left-0 text-[#333] text-[48px] top-0 whitespace-nowrap">
          {sector.number}
        </p>
      </div>

      {/* Icon + title column */}
      <div className="flex flex-[1_0_0] gap-[12px] items-start min-w-px relative">
        <div className="flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative">
          <div className="flex gap-[24px] items-center relative shrink-0 w-full">
            <div className="border border-[#0f0f0f] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
              <img
                alt=""
                aria-hidden="true"
                src={sector.iconSrc}
                width={sector.iconWidth}
                height={sector.iconHeight}
                className="block"
                style={{
                  width: `${sector.iconWidth}px`,
                  height: `${sector.iconHeight}px`,
                }}
              />
            </div>
            <p className="flex-[1_0_0] font-display font-extrabold leading-[28px] min-w-px relative text-[20px] text-[#0f0f0f]">
              {sector.title}
            </p>
          </div>
        </div>
      </div>

      {/* Description column */}
      <div className="flex flex-[1_0_0] flex-col items-start min-w-px relative">
        <p className="font-sans font-normal leading-[1.6] relative text-[16px] text-[#333] w-full">
          {sector.description}
        </p>
      </div>
    </div>
  );
}

export function KeySectors() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        {/* Heading + sub copy */}
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-center w-full">
            <h2 className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-[#0f0f0f] w-full">
              Key Sectors of Operation
            </h2>
          </div>
          <div className="flex flex-col items-start w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
              {"Our systems-first approach allows us to solve the specific bottlenecks found in high-volume and data-intensive industries. "}
            </p>
          </div>
        </div>

        {/* 5 sector rows */}
        <div className="flex flex-col gap-[24px] items-start justify-center w-full">
          {sectors.map((sector) => (
            <SectorRow key={sector.number} sector={sector} />
          ))}
        </div>

        {/* Bottom CTA — black pill */}
        <button
          type="button"
          className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] relative rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbfb]"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Get My Free Proposal
          </span>
        </button>
      </div>
    </div>
  );
}
