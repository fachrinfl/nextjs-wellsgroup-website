/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { icons } from "@/lib/icons";

/**
 * Navbar — the main header (logo + nav links + "Get a Proposal" CTA)
 * inside the rounded hero frame (Figma node 534:5254).
 *
 * Per Figma export the shadow is a CSS `filter: drop-shadow(0 10px 15px
 * rgba(11,15,25,0.04))` (NOT a box-shadow).
 *
 * Figma also specs `backdrop-filter: blur(12px)` on the navbar, but
 * we intentionally omit it: the navbar and the hero both sit over the
 * same static <HeroFrame /> video, so a blur on just the navbar
 * produces a visible seam where it meets the hero (and combined with
 * `drop-shadow` on the same element it can wash the whole strip out
 * to near-white in Chromium). Without the blur, the navbar is
 * transparent and shows the frame-level 50% darkening identically to
 * the hero.
 */
export function Navbar() {
  return (
    <div className="flex flex-col items-center px-6 md:px-12 lg:px-[80px] w-full drop-shadow-[0px_10px_15px_rgba(11,15,25,0.04)]">
      <div className="flex items-center justify-between py-[12px] lg:py-[16px] w-full">
        {/* Logo */}
        <Link href="/" className="flex gap-[8px] items-center shrink-0">
          <span className="font-sans font-bold leading-[24px] lg:leading-[28px] text-[20px] lg:text-[24px] text-white tracking-[-0.5px] whitespace-nowrap">
            WellsGroup
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex gap-[32px] items-center justify-center shrink-0">
          <button type="button" className="flex gap-[4px] items-center cursor-pointer">
            <span className="font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap">
              Services
            </span>
            <img src={icons.arrowDown} alt="" aria-hidden="true" width={24} height={24} className="size-6 shrink-0" />
          </button>
          <button type="button" className="flex gap-[4px] items-center cursor-pointer">
            <span className="font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap">
              Case Studies
            </span>
            <img src={icons.arrowDown} alt="" aria-hidden="true" width={24} height={24} className="size-6 shrink-0" />
          </button>
          <button type="button" className="flex gap-[4px] items-center cursor-pointer">
            <span className="font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap">
              About
            </span>
            <img src={icons.arrowDown} alt="" aria-hidden="true" width={24} height={24} className="size-6 shrink-0" />
          </button>
          <a href="#" className="font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap">
            Contact Us
          </a>
        </nav>

        {/* CTA: "Get a Proposal" — solid #d735ff border, gradient text
            (#d735ff → #008adf) clipped to the glyphs via bg-clip-text. */}
        <div className="flex gap-[24px] items-center py-px shrink-0">
          <button
            type="button"
            className="border-2 border-[#d735ff] flex flex-col items-center justify-center px-[16px] py-[8px] lg:px-[24px] lg:py-[14px] rounded-[100px] cursor-pointer transition-colors hover:bg-[#d735ff]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
          >
            <span className="bg-gradient-to-r from-[#d735ff] to-[#008adf] bg-clip-text font-sans font-semibold leading-[20px] text-[12px] lg:text-[14px] text-center text-transparent whitespace-nowrap">
              Get a Proposal
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
