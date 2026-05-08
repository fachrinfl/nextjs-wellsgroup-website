/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { ContactFormCard } from "@/components/ui/ContactFormCard";

/**
 * About → Our Values hero (Figma node 605:9871).
 *
 * Pixel-perfect against Figma. Desktop-only — no responsive prefixes.
 *
 * Layout matches the other About heroes (`pb-[72px] pt-[32px]` outer,
 * `flex gap-[64px] items-center max-w-[1280px]` inner row, fixed
 * `w-[720px]` left column, `flex-1` frosted contact card right).
 *
 * Heading group nested per Figma:
 *  - Outer wrapper `gap-[24px]` separates heading group from body —
 *    matches the canonical hero title↔description spacing
 *  - Inner wrapper `gap-[12px]` contains just the H1 here (no
 *    eyebrow pill on this page) — kept for consistency with sibling
 *    heroes
 *  - Body wrapper containing 4 `<p>` tags with `whitespace-pre-wrap`
 *    and `mb-0` on the first three to preserve Figma's manual
 *    line breaks
 *
 * Form fields: Inputs auto-height with `py-[12px]`; Options/select
 * rows are explicit `h-[44px]` per Figma.
 */

export function OurValuesHero() {
  return (
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* LEFT COLUMN — heading, copy, CTAs */}
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          {/* Heading group + body */}
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start w-full">
              <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
                <span className="block">The Principles of Engineering</span>
                <span className="block">and Ownership</span>
              </h1>
            </div>

            {/* Body — 4 `<p>` per Figma export, preserving manual line breaks */}
            <div className="flex flex-col items-start w-full">
              <div className="flex flex-col font-sans font-normal text-[16px] text-[#a0a7b8] w-full whitespace-pre-wrap">
                <p className="leading-[1.6] mb-0">
                  {`At WellsGroup, our values are not marketing slogans. They are the operational standards `}
                </p>
                <p className="leading-[1.6] mb-0">
                  {`that govern how we build technology and how we manage the systems that run `}
                </p>
                <p className="leading-[1.6] mb-0">
                  {`our partners' businesses. Since 2022, these principles have allowed us to maintain a clear distinction between a project-based agency and a dedicated technology operator. `}
                </p>
                <p className="leading-[1.6]">
                  {`We believe that the quality of a system is a direct reflection of the values held by its builders. `}
                </p>
              </div>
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
