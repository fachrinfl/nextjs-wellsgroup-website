/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Standards of Execution — Figma node 584:13881.
 *
 * NOT an accordion: per Figma every row is visible at once with its
 * description on the right. Each row is a 3-column flex layout:
 *   [number]  [icon-circle + title]  [description]
 * with a thin grey hairline (`border-b border-[#a0a7b8]`) under each
 * row. Rows have `flex-[1_0_0]` on each column so the three columns
 * are equal width.
 *
 * Section pixel-perfect:
 *  - Outer: `bg-[#0f0f0f] py-[100px] rounded-[64px]` (all four corners
 *    rounded — sits as a discrete dark island between two light panels)
 *  - Inner: `gap-[48px] items-center max-w-[1280px]`
 *  - Heading container: `gap-[24px] items-center` with H2 centered
 *    (h-[40px], 36px Manrope ExtraBold) and sub copy centered
 *    (16px Inter Regular tertiary text)
 *  - Rows container: `gap-[24px] items-start justify-center w-full`
 *  - Each row: `gap-[32px] items-center pb-[24px] border-b`
 *  - Number: `flex-[1_0_0] h-[48px]` with absolute-positioned
 *    `text-[48px]` Inter Bold tertiary text
 *  - Icon + title: `flex-[1_0_0] gap-[12px] items-start min-w-px`
 *    nested down to `gap-[24px] items-center` row of:
 *      - 64×64 circle (`border border-[#a0a7b8] rounded-[64px]`) with
 *        the gradient SVG icon centered inside at its native size
 *      - title `flex-[1_0_0] text-[20px] Manrope ExtraBold leading-[28px]`
 *  - Description: `flex-[1_0_0] flex-col items-start min-w-px`
 *    containing `text-[16px] Inter Regular tertiary text`
 *  - Bottom CTA: gradient pill, `Book a System Consultation`
 *
 * Icons (from `/temp` — single colored SVGs, not 2-vector composites):
 *  - `standardsDocument` → row 01 (24×24, famicons:document-outline)
 *  - `standardsApi`      → row 02 (19×19 per Figma, Group.svg)
 *  - `standardsMonitoring` → row 03 (24×24, eos-icons:monitoring)
 *  - `standardsAgile`    → row 04 (20×20, network/agile-evolution)
 */

type Standard = {
  number: string;
  title: string;
  description: string;
  iconSrc: string;
  iconSize: number;
};

const standards: Standard[] = [
  {
    number: "01",
    title: "Transparency in Documentation",
    description:
      "Every system we build is thoroughly documented. This ensures that the technical logic is clear, and the business maintains full control over its digital assets. ",
    iconSrc: icons.standardsDocument,
    iconSize: 24,
  },
  {
    number: "02",
    title: "API-First Integration",
    description:
      "We build systems to be “talkative.” Every platform is designed to integrate seamlessly with your existing or future toolset.",
    iconSrc: icons.standardsApi,
    iconSize: 19,
  },
  {
    number: "03",
    title: "Proactive Monitoring",
    description:
      "We utilize real-time alerts to identify and resolve potential issues before they impact your operations or customer experience. ",
    iconSrc: icons.standardsMonitoring,
    iconSize: 24,
  },
  {
    number: "04",
    title: "Agile Evolution",
    description:
      "We refine systems based on real user data, ensuring the technology evolves in parallel with your strategic goals. ",
    iconSrc: icons.standardsAgile,
    iconSize: 20,
  },
];

function StandardRow({ standard }: { standard: Standard }) {
  return (
    <div className="border-b border-[#a0a7b8] border-solid flex gap-[32px] items-center pb-[24px] relative shrink-0 w-full">
      {/* Number column */}
      <div className="flex-[1_0_0] h-[48px] min-w-px relative">
        <p className="absolute font-sans font-bold leading-[48px] left-0 text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
          {standard.number}
        </p>
      </div>

      {/* Icon + title column */}
      <div className="flex flex-[1_0_0] gap-[12px] items-start min-w-px relative">
        <div className="flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative">
          <div className="flex gap-[24px] items-center relative shrink-0 w-full">
            <div className="border border-[#a0a7b8] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
              <img
                alt=""
                aria-hidden="true"
                src={standard.iconSrc}
                width={standard.iconSize}
                height={standard.iconSize}
                className="block"
                style={{
                  width: `${standard.iconSize}px`,
                  height: `${standard.iconSize}px`,
                }}
              />
            </div>
            <p className="flex-[1_0_0] font-display font-extrabold leading-[28px] min-w-px text-[20px] text-white">
              {standard.title}
            </p>
          </div>
        </div>
      </div>

      {/* Description column */}
      <div className="flex flex-[1_0_0] flex-col items-start min-w-px relative">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
          {standard.description}
        </p>
      </div>
    </div>
  );
}

export function StandardsOfExecution() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        {/* Heading + sub copy */}
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-center w-full">
            <h2 className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full">
              Standards of Execution
            </h2>
          </div>
          <div className="flex flex-col items-start w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-full">
              To maintain high levels of quality across all digital systems, we
              adhere to several internal operational standards:
            </p>
          </div>
        </div>

        {/* 4 standards rows */}
        <div className="flex flex-col gap-[24px] items-start justify-center w-full">
          {standards.map((standard) => (
            <StandardRow key={standard.number} standard={standard} />
          ))}
        </div>

        {/* Bottom CTA */}
        <button
          type="button"
          className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f] shrink-0"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Book a System Consultation
          </span>
        </button>
      </div>
    </div>
  );
}
