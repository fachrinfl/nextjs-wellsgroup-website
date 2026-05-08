/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Cross-Industry Capability — Figma node 600:16816.
 *
 * Two-column dark panel:
 *   [Left] looping motion-graphic video (replaces the static Unsplash
 *   placeholder in the Figma export — the temp asset is an MP4
 *   illustrating the cross-industry montage)
 *   [Right] heading + 2-paragraph body + "We focus on:" 4-bullet list
 *   (gradient circle-check bullets) + gradient pill CTA
 *
 * Pixel-perfect against Figma:
 *  - Outer: `bg-[#0f0f0f] py-[100px] rounded-[64px]` — all 4 corners
 *    rounded, sits as a discrete dark island
 *  - Inner row: `flex gap-[64px] items-start max-w-[1280px]`
 *  - Each column: `flex-[1_0_0]` (50/50 split)
 *  - Left video: `h-[408px] w-full` with asymmetric corners
 *    `rounded-bl-[48px] rounded-tr-[48px]`
 *  - Right column: `gap-[32px] items-start justify-center` with the
 *    heading group on top and the gradient CTA at the bottom
 *  - Heading group: `gap-[24px]`; H2 `h-[40px] text-[36px] w-[650px]`
 *    (Manrope ExtraBold white); body 2 paragraphs `gap-[16px]` at
 *    16px Inter Regular tertiary-text
 *  - "We focus on:" label: 16px Inter SEMIBOLD `#a0a7b8`
 *  - List: `flex gap-[12px] items-start` with two columns of 2 items
 *    each (vertical pairs, NOT a 2-row row-flow grid). Each item:
 *    `flex gap-[16px] items-center` with 20×20 gradient check + 16px
 *    Inter Semi Bold tertiary-text label
 *  - CTA: gradient pill `Book a System Consultation`
 */

const focusColumns = [
  ["How your industry operates", "Regulatory compliance"],
  ["Security", "Performance needs"],
] as const;

function FocusItem({ label }: { label: string }) {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <div className="relative shrink-0 size-[20px]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute inset-0 block max-w-none size-full"
          src={icons.checkGradient}
        />
      </div>
      <p className="flex flex-[1_0_0] flex-col font-sans font-semibold leading-[1.6] min-w-px relative text-[16px] text-[#a0a7b8]">
        {label}
      </p>
    </div>
  );
}

export function CrossIndustryCapability() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center py-[100px] rounded-[64px] w-full">
      <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
        {/* Left — looping video */}
        <div className="flex flex-[1_0_0] flex-col gap-[32px] h-[400px] items-start min-w-px relative">
          <div className="h-[408px] overflow-hidden relative rounded-bl-[48px] rounded-tr-[48px] shrink-0 w-full">
            <video
              className="absolute inset-0 size-full object-cover pointer-events-none"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/videos/cross-industry-bg.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Right — content */}
        <div className="flex flex-[1_0_0] flex-col gap-[32px] items-start justify-center min-w-px relative">
          <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-full">
            {/* Heading */}
            <div className="flex flex-col items-start relative shrink-0 w-full">
              <h2 className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-white w-[650px]">
                Cross-Industry Capability
              </h2>
            </div>

            {/* Body — 2 paragraphs */}
            <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
              <p className="font-sans font-normal leading-[1.6] relative text-[16px] text-[#a0a7b8] w-full">
                {`While the industries we serve are diverse, the underlying technical requirements remain the same: the need for a single source of truth, automated reporting, and a scalable foundation. `}
              </p>
              <p className="font-sans font-normal leading-[1.6] relative text-[16px] text-[#a0a7b8] w-full">
                {`Whether we are deploying a lead qualification system for a logistics firm or building a custom ERP for a media house, we apply the same high standards of technical integrity. `}
              </p>
            </div>

            {/* "We focus on" list */}
            <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              <div className="flex items-center relative shrink-0 w-full">
                <p className="flex flex-[1_0_0] flex-col font-sans font-semibold leading-[1.6] min-w-px relative text-[16px] text-[#a0a7b8]">
                  We focus on:
                </p>
              </div>

              <div className="flex gap-[12px] items-start relative shrink-0 w-full">
                {focusColumns.map((column, columnIndex) => (
                  <div
                    key={columnIndex}
                    className="flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative"
                  >
                    {column.map((label) => (
                      <FocusItem key={label} label={label} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gradient CTA pill */}
          <button
            type="button"
            className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] relative rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Book a System Consultation
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
