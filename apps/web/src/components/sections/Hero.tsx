/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

/**
 * Hero — Figma node 534:5280, lives inside the rounded HeroFrame.
 * Two-column layout: left has heading + intro + 2 CTAs, right has the
 * frosted-glass "Contact Us!" form card.
 *
 * Pixel-perfect against the export at node 534:5253:
 *  - Section: pt-[32px] pb-[72px], max-w-[1280px], gap-[64px], items-center.
 *  - Left col: w-full lg:w-[720px], gap-[24px] vertical.
 *  - Heading: Manrope 800 72px, leading 1.1, tracking -1px, white.
 *  - Body copy: Inter 400 16px, leading 1.6, color #a0a7b8.
 *  - Buttons row: gap-[16px], pt-[16px].
 *  - Primary CTA: gradient #c635ff → #0095df, rounded-[100px], py-[20px] px-[32px].
 *  - Secondary CTA: no border, no bg, rounded-[8px], gap-[8px].
 *  - Form card: rgba(51,51,51,0.5) bg, backdrop-blur-[42px],
 *    border 1px rgba(198,198,204,0.1), rounded-[32px], px-[33px] py-[49px],
 *    gap-[24px], shadow 0 24px 48px rgba(25,28,30,0.06).
 *  - Submit button: bg-[#0f0f0f], border 1px #d735ff, rounded-[100px],
 *    text uses the same #d735ff → #008adf gradient as the navbar CTA,
 *    clipped to the glyphs via bg-clip-text.
 */

type FormFieldProps = {
  label: string;
  /** When true, render the chevron-down icon at the right (used for selects). */
  withChevron?: boolean;
};

/**
 * Single-line form field. All variants render at the same height (the
 * intrinsic 46.4px from `py-[12px]` + the 22.4-px line-height of the
 * label). The chevron variant inlines a 21-px icon at the right with
 * the same vertical centering as the label so chevron and text-only
 * fields are visually identical in height.
 */
function FormField({ label, withChevron }: FormFieldProps) {
  return (
    <div className="bg-[#f6f4f1] flex items-center gap-[8px] px-[16px] py-[12px] rounded-[16px] w-full overflow-clip">
      <div className="flex-1 min-w-px overflow-clip">
        <span className="font-sans font-normal leading-[22.4px] text-[14px] text-[#a0a7b8]">
          {label}
        </span>
      </div>
      {withChevron ? (
        <div className="size-[21px] shrink-0 overflow-clip">
          <img
            alt=""
            aria-hidden="true"
            className="block size-full"
            src={figmaAssets.imgSvg}
          />
        </div>
      ) : null}
    </div>
  );
}

export function Hero() {
  return (
    /*
     * No background here — the Figma full-frame
     * `linear-gradient(rgba(15,15,15,0.50), rgba(15,15,15,0.50)), #100A08`
     * tint is painted as one layer in <HeroFrame /> over the video, so
     * navbar and hero share the exact same tint without a visible seam.
     */
    <div className="flex flex-col items-center justify-center overflow-clip pb-12 pt-8 lg:pb-[72px] lg:pt-[32px] px-6 md:px-12 lg:px-[80px] w-full">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-[64px] items-center w-full">
        {/* LEFT COLUMN — heading, copy, CTAs */}
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-full lg:w-[720px]">
          <div className="flex flex-col gap-[16px] items-start w-full">
            <h1 className="font-display font-extrabold leading-[1.1] text-[32px] sm:text-[40px] md:text-[56px] lg:text-[72px] text-white tracking-[-1px] w-full">
              <span className="block">Building</span>
              <span className="block">Technology</span>
              <span className="block">That Operates.</span>
            </h1>

            <div className="pt-[8px] w-full">
              <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#a0a7b8]">
                WellsGroup, established in 2022, is a robust technology organization. We go beyond
                the typical agency model, building and operating a unified digital infrastructure.
                We are more like a seamless operational ecosystem for modern commerce, replacing
                confusing, disjointed tools.
                <br />
                We don&apos;t just deliver software - we engineer the structural integrity of your
                business to ensure it survives production pressure and thrives under growth.
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-[16px] items-start pt-[16px] w-full">
            <button
              type="button"
              className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[20px] py-[14px] sm:px-[32px] sm:py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[14px] sm:text-[16px] text-center text-white whitespace-nowrap">
                Book a System Consultation
              </span>
            </button>
            <button
              type="button"
              className="flex gap-[8px] items-center justify-center px-[20px] py-[14px] sm:px-[32px] sm:py-[20px] rounded-[8px] cursor-pointer transition-opacity hover:opacity-80 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[14px] sm:text-[16px] text-center text-white whitespace-nowrap">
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

        {/* RIGHT COLUMN — frosted contact form card.
             No `onSubmit` handler here so this stays a Server Component;
             wire it up to a route handler / server action when the
             backend is ready. */}
        <form
          className="backdrop-blur-[42px] bg-[rgba(51,51,51,0.5)] border border-[rgba(198,198,204,0.1)] flex w-full lg:flex-1 lg:w-auto flex-col gap-[24px] items-start min-w-px overflow-clip px-6 py-8 lg:px-[33px] lg:py-[49px] rounded-[32px] shadow-[0px_24px_48px_0px_rgba(25,28,30,0.06)]"
          action="#"
        >
          <h2 className="font-display font-extrabold leading-[32px] text-[20px] lg:text-[24px] text-white">
            Contact Us!
          </h2>

          <div className="flex flex-col gap-[16px] items-start w-full">
            <FormField label="Name" />
            <FormField label="Company" />

            {/* Email + Phone — 2-column grid (matches the Figma screenshot) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] w-full">
              <FormField label="Email Address" />
              <FormField label="Phone Number" />
            </div>

            {/* Selects (chevron right) */}
            <FormField label="Where Did Your Hear About WellsGroup?" withChevron />
            <FormField label="Services You are Interested In" withChevron />

            {/* Textarea — taller field with extra bottom padding */}
            <div className="bg-[#f6f4f1] flex items-start justify-center overflow-clip pb-[52px] pt-[12px] px-[16px] rounded-[16px] w-full">
              <div className="flex flex-1 flex-col items-start min-w-px">
                <span className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                  How Can We Help?
                </span>
              </div>
            </div>
          </div>

          {/* Submit — bg #0f0f0f, 1px #d735ff border, gradient text
              (#d735ff → #008adf) clipped to the glyphs. */}
          <button
            type="submit"
            className="bg-[#0f0f0f] border border-[#d735ff] flex flex-col items-center px-[32px] py-[20px] rounded-[100px] w-full cursor-pointer transition-colors hover:bg-[#d735ff]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
          >
            <span className="bg-gradient-to-r from-[#d735ff] to-[#008adf] bg-clip-text font-sans font-semibold leading-[1.6] text-[16px] text-center text-transparent whitespace-nowrap">
              Get My Free Proposal
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
