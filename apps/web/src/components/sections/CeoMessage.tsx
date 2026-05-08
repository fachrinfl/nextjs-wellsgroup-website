/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { icons } from "@/lib/icons";

/**
 * "A Message from Our CEO" — Figma node 538:6032.
 *
 * Two-column layout: a `608px` portrait on the left with `bl/tr-[84px]`
 * asymmetric rounding, and a stacked text column on the right that
 * holds the quote icon, heading, body copy with a gradient "At
 * WellsGroup" inline span, and the CEO's name + title.
 *
 * Pixel-perfect details per Figma:
 *  - Outer `px-[80px] py-[100px]` fixed
 *  - Row `flex gap-[64px] items-center w-full`, two `flex-1` cells
 *  - Image col `flex-1 gap-[32px]`; image `h-[608px]
 *    rounded-bl-[84px] rounded-tr-[84px]` (asymmetric corners)
 *  - Text col `flex-1 gap-[24px] items-start justify-center`:
 *    * 64×64 quote icon
 *    * Heading wrapper `gap-[24px] max-w-[672px]`:
 *        - H2 `Manrope ExtraBold 36/1.2 h-[40px]`
 *        - Body `Inter Regular 16/1.6 #a0a7b8` with the inline
 *          gradient span "At WellsGroup" (`from-[#d735ff] to-[#008adf]`
 *          clipped to text)
 *    * Attribution `gap-[4px]`:
 *        - Name `Manrope ExtraBold 24/32`
 *        - Title `Inter Regular 14/1.6 #a0a7b8`
 *
 * The `theme` prop swaps heading + name color from white (dark page bg
 * on Home) to `#0f0f0f` (light bg used by Long-Term Vision); the body
 * color also swaps from `#a0a7b8` to `#333`. The quote icon is a
 * white-toned PNG, so we apply Tailwind's `invert` filter on light
 * theme to flip it dark.
 */

type CeoMessageProps = {
  theme?: "dark" | "light";
};

export function CeoMessage({ theme = "dark" }: CeoMessageProps = {}) {
  const isLight = theme === "light";
  const headingClass = isLight ? "text-[#0f0f0f]" : "text-white";
  const bodyColor = isLight ? "#333" : "#a0a7b8";

  return (
    <div className="flex flex-col items-center px-[80px] py-[100px] relative shrink-0 w-full">
      <div className="flex gap-[64px] items-center relative shrink-0 w-full">
        {/* Image column */}
        <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px relative">
          <div className="h-[608px] relative rounded-bl-[84px] rounded-tr-[84px] shrink-0 w-full overflow-hidden">
            <img
              alt=""
              aria-hidden="true"
              className="absolute inset-0 max-w-none object-cover size-full"
              src={figmaAssets.imgVitalyGarievJPLvaZ06Uy0Unsplash1}
            />
            <img
              alt=""
              aria-hidden="true"
              className="absolute inset-0 max-w-none object-cover size-full"
              src={figmaAssets.imgVitalyGarievJPLvaZ06Uy0Unsplash2}
            />
          </div>
        </div>

        {/* Text column */}
        <div className="flex flex-1 flex-col gap-[24px] items-start justify-center min-w-px relative">
          {/* Quote icon */}
          <div className="relative shrink-0 size-[64px]">
            <img
              alt=""
              aria-hidden="true"
              src={icons.quote}
              width={64}
              height={64}
              className={`size-full ${isLight ? "invert" : ""}`}
            />
          </div>

          {/* Heading + body */}
          <div className="flex flex-col gap-[24px] items-start max-w-[672px] relative shrink-0 w-full">
            <h2
              className={`flex items-center font-display font-extrabold h-[40px] leading-[1.2] text-[36px] ${headingClass} w-full`}
            >
              A Message from Our CEO
            </h2>
            <p
              className="font-sans font-normal leading-[1.6] text-[16px] w-full"
              style={{ color: bodyColor }}
            >
              Technology should be a stabilizing force for your business, not a
              source of complexity.{" "}
              <span className="bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] text-transparent">
                At WellsGroup
              </span>
              , our responsibility doesn&apos;t end when the code is written. We
              stay in the trenches with our partners to ensure the systems we
              build continue to perform as their operational demands evolve.
            </p>
          </div>

          {/* Attribution */}
          <div className="flex flex-col gap-[4px] items-start relative shrink-0 w-full">
            <p
              className={`font-display font-extrabold leading-[32px] text-[24px] ${headingClass} w-full`}
            >
              Javokhir Khasanov
            </p>
            <p
              className="font-sans font-normal leading-[1.6] text-[14px] w-full"
              style={{ color: bodyColor }}
            >
              Chief Executive Officer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
