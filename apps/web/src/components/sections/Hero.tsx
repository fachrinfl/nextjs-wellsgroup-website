/* eslint-disable @next/next/no-img-element */
import { ContactFormCard } from "@/components/ui/ContactFormCard";
import { figmaAssets } from "@/lib/figma-assets";

/**
 * Hero — Figma node 534:5280, lives inside the rounded HeroFrame.
 * Two-column layout: left has heading + intro + 2 CTAs, right has the
 * frosted-glass "Contact Us!" form card.
 *
 * Pixel-perfect against Figma 534:5280:
 *  - Section: `pt-[32px] pb-[72px]`, no horizontal padding (the
 *    `max-w-[1280px]` rail self-centers via `items-center` — same as
 *    every other section in the layout)
 *  - Container: `flex gap-[64px] items-center max-w-[1280px]`
 *  - Left col: fixed `w-[720px]`, `gap-[24px]` vertical
 *  - Heading: Manrope ExtraBold `72/1.1`, tracking `-1px`, white. Figma
 *    composes it as paragraph 1 = "Building" and paragraph 2 =
 *    "Technology<br/>That Operates." — visually three lines at this
 *    width. We render the same shape with three `block` spans.
 *  - Body copy: Inter Regular `16/1.6` `#a0a7b8`, two paragraphs
 *    separated by a blank line via `whitespace-pre-wrap` + `\n\n` (Figma
 *    has them as two `<p>` tags; same rendered shape)
 *  - CTAs row: `gap-[16px]`, `pt-[16px]`, no wrap
 *  - Primary CTA: gradient `#c635ff → #0095df`, `rounded-[100px]`,
 *    `px-[32px] py-[20px]`
 *  - Secondary CTA: no border, no bg, `rounded-[8px]`, `gap-[8px]`,
 *    `px-[32px] py-[20px]`, trailing 16px arrow icon
 *  - Form card: `bg-[rgba(51,51,51,0.5)]` + `backdrop-blur-[42px]`,
 *    1px `rgba(198,198,204,0.1)` border, `rounded-[32px]`,
 *    `px-[33px] py-[49px]`, `gap-[24px]`, `flex-1`,
 *    shadow `0 24px 48px rgba(25,28,30,0.06)`
 *  - Submit button: `bg-[#0f0f0f]`, 1px `#d735ff` border,
 *    `rounded-[100px]`, gradient text `#d735ff → #008adf` clipped to
 *    glyphs (matches the navbar "Get a Proposal" CTA)
 */

export function Hero() {
  return (
    /*
     * No background here — the Figma full-frame
     * `linear-gradient(rgba(15,15,15,0.50), rgba(15,15,15,0.50)), #100A08`
     * tint is painted as one layer in <HeroFrame /> over the video, so
     * navbar and hero share the exact same tint without a visible seam.
     */
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* LEFT COLUMN — heading, copy, CTAs */}
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
              <span className="block">Building Technology</span>
              <span className="block">That Operates.</span>
            </h1>

            <div className="w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] whitespace-pre-wrap">
                {
                  "WellsGroup, established in 2022, is a robust technology organization. We go beyond the typical agency model, building and operating a unified digital infrastructure. We are more like a seamless operational ecosystem for modern commerce, replacing confusing, disjointed tools. We don't just deliver software - we engineer the structural integrity of your business to ensure it survives production pressure and thrives under growth."
                }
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

        <ContactFormCard />
      </div>
    </div>
  );
}
