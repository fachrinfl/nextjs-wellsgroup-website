/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Shared visual primitives for the service-page body sections —
 * `BrandingBody`, `CustomWebsiteBody`, etc. Consolidated here so the
 * gradient pill, black pill, and gradient checkmark bullet stay
 * pixel-identical across every services sub-page (and so adding a
 * new page doesn't tempt anyone to re-implement them inline).
 *
 * Buttons take a `darkSurface` flag so the focus ring offset reads
 * correctly whether the parent panel is `bg-[#0f0f0f]` or
 * `bg-[#fbfbfb]`. Defaults are the most common surface for each pill.
 */

export function GradientCheckIcon({ size = 20 }: { size?: number } = {}) {
  return (
    <img
      alt=""
      aria-hidden="true"
      src={icons.checkGradient}
      className="block shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

export function GradientCtaButton({
  children,
  darkSurface = true,
}: {
  children: React.ReactNode;
  darkSurface?: boolean;
}) {
  return (
    <button
      type="button"
      className={`bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 ${
        darkSurface
          ? "focus-visible:ring-offset-[#0f0f0f]"
          : "focus-visible:ring-offset-[#fbfbfb]"
      }`}
    >
      <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}

export function BlackCtaButton({
  children,
  darkSurface = false,
}: {
  children: React.ReactNode;
  darkSurface?: boolean;
}) {
  return (
    <button
      type="button"
      className={`bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 ${
        darkSurface
          ? "focus-visible:ring-offset-[#0f0f0f]"
          : "focus-visible:ring-offset-[#fbfbfb]"
      }`}
    >
      <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
        {children}
      </span>
    </button>
  );
}
