/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { ContactFormCard } from "@/components/ui/ContactFormCard";

/**
 * About → How We Operate hero (Figma node 584:13341).
 *
 * Desktop-only — no responsive breakpoints. Per Figma:
 *  - Outer wrapper: `pb-[72px] pt-[32px] px-[80px]` (page gutters
 *    matching the Navbar so both rails line up)
 *  - Inner container: `max-w-[1280px]` content rail, `gap-[64px]`
 *    between the two columns
 *  - Left column: fixed `w-[720px]`, `gap-[24px]`, with the H1 at
 *    72px / 1.1 / -1px tracking and 2-paragraph body at 16px / 1.6
 *  - Right column: `flex-1` (fills the remaining space), frosted
 *    glass card at `rounded-[32px] px-[33px] py-[49px] gap-[24px]`,
 *    with the same Contact Us card used across all About pages
 */

export function OperationalFrameworkHero() {
  return (
    <div className="flex flex-col items-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* LEFT COLUMN — heading, copy, CTAs */}
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
              <span className="block">Our Operational</span>
              <span className="block">Framework</span>
            </h1>

            <div className="w-full flex flex-col gap-[16px]">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
                WellsGroup operates on a model of ownership and engineering
                discipline. Since 2022, we have moved away from the &ldquo;billable
                hour&rdquo; mindset of traditional agencies toward a model focused
                on system uptime and operational reliability. We do not just
                deliver code; we manage the technical lifecycle of the systems
                that run your business.
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
                Our methodology ensures that every technical decision is grounded
                in the practical realities of how a business operates day to day.
              </p>
            </div>
          </div>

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
