/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { ContactFormCard } from "@/components/ui/ContactFormCard";

/**
 * About → Long-Term Vision hero (Figma node 605:7252).
 *
 * Pixel-perfect against Figma. Desktop-only — no responsive prefixes.
 *
 * Layout:
 *  - Outer: `pb-[72px] pt-[32px]` (no horizontal padding; content
 *    centers via `items-center` outer + `max-w-[1280px]` inner)
 *  - Inner row: `flex gap-[64px] items-center max-w-[1280px]`
 *  - Left column: fixed `w-[720px]`, `gap-[24px]`
 *  - Right column: `flex-1` frosted contact card
 *
 * Heading group nesting (per Figma):
 *  - Outer wrapper: `gap-[24px]` separating (eyebrow + H1 group) from
 *    body — matches the canonical hero title↔description spacing
 *  - Inner wrapper: `gap-[12px]` between eyebrow pill and H1
 *  - Body wrapper: `flex-col items-start`
 *
 * Eyebrow pill:
 *  - `bg-[rgba(255,255,255,0.1)] px-[16px] py-[8px] rounded-[100px]`
 *  - Text: 10px Inter MEDIUM (not semibold), `tracking-[0.25px]`
 *    (numeric, not `0.25em`), `leading-[15px]`, uppercase, white
 *
 * H1: 72px Manrope ExtraBold, `tracking-[-1px]`, `leading-[1.1]`,
 * all-white (no gradient mid-span — current Figma renders the entire
 * heading in solid white).
 *
 * Form fields: 14px Inter Regular tertiary placeholder, `rounded-[16px]`
 * cream `bg-[#f6f4f1]`. Inputs auto-height (`py-[12px]`); Options/select
 * rows are explicit `h-[44px]` per Figma.
 */

export function LongTermVisionHero() {
  return (
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* LEFT COLUMN — heading, copy, CTAs */}
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          {/* Heading group (eyebrow + H1) + body */}
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start w-full">
              {/* Eyebrow pill */}
              <span className="inline-flex flex-col items-center bg-[rgba(255,255,255,0.1)] px-[16px] py-[8px] rounded-[100px]">
                <span className="font-sans font-medium leading-[15px] text-[10px] text-white tracking-[0.25px] uppercase">
                  Our Long-Term Vision
                </span>
              </span>

              {/* H1 — all white per Figma (no gradient mid-span) */}
              <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
                <span className="block">Building Durable</span>
                <span className="block">Technology Organization</span>
              </h1>
            </div>

            {/* Body */}
            <div className="flex flex-col items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                {`WellsGroup's vision is to become a global standard for how technology is built and operated. We have looked beyond the project-to-project cycle common in the IT industry from the boot. Our goal is to develop a self-sustaining ecosystem of digital infrastructure that powers the world's most efficient companies. We are building a legacy of technical excellence where every system we deploy serves as a reliable building block for future growth. `}
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-[16px] items-start pt-[16px] w-full">
            <button
              type="button"
              className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Book a System Consultation
              </span>
            </button>
            <button
              type="button"
              className="flex gap-[8px] items-center justify-center px-[32px] py-[20px] rounded-[8px] cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Explore Our Services
              </span>
              <div className="relative shrink-0 size-[16px]">
                <img
                  alt=""
                  aria-hidden="true"
                  className="absolute block inset-0 max-w-none size-full"
                  src={figmaAssets.imgIcon}
                />
              </div>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN — frosted contact form card */}
        <ContactFormCard />
      </div>
    </div>
  );
}
