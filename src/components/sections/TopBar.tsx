import { icons } from "@/lib/icons";

/**
 * TopBar — the thin social/contact strip that sits ABOVE the rounded
 * hero frame on the homepage. Solid `#100a08` background. Per Figma
 * structure, this is a sibling to node 534:5253, not a child of it,
 * so it lives outside <HeroFrame /> and doesn't get the rounded
 * bottom corners or the video background.
 */
export function TopBar() {
  return (
    <div className="hidden md:flex backdrop-blur-[12px] bg-[#100a08] flex-col items-center px-6 md:px-12 lg:px-[80px] w-full drop-shadow-[0px_10px_15px_rgba(11,15,25,0.04)]">
      <div className="flex items-center justify-between py-[12px] w-full">
        {/* Social links */}
        <div className="flex gap-[12px] items-center shrink-0">
          <a href="#" aria-label="Facebook" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.facebook}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4"
            />
          </a>
          <a href="#" aria-label="LinkedIn" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.linkedin}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4"
            />
          </a>
          <a href="#" aria-label="X (Twitter)" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.xTwitter}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4"
            />
          </a>
          <a href="#" aria-label="Instagram" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.instagram}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4"
            />
          </a>
          <a href="#" aria-label="YouTube" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.youtube}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4"
            />
          </a>
        </div>

        {/* Right side links */}
        <div className="hidden md:flex gap-[32px] items-center py-px shrink-0">
          <a href="#" className="flex gap-[4px] items-center shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.helpCenter}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4 shrink-0"
            />
            <span className="font-sans font-normal leading-[20px] text-[14px] text-[#a0a7b8] whitespace-nowrap">
              Help Center
            </span>
          </a>
          <button
            type="button"
            className="flex gap-[4px] items-center shrink-0 cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.language}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4 shrink-0"
            />
            <span className="font-sans font-normal leading-[20px] text-[14px] text-[#a0a7b8] whitespace-nowrap">
              EN
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.arrowDown}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4 shrink-0"
            />
          </button>
          <a
            href="tel:+15551234567"
            className="flex gap-[4px] items-center shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icons.phone}
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4 shrink-0"
            />
            <span className="font-sans font-semibold leading-[20px] text-[14px] text-[#a0a7b8] whitespace-nowrap">
              +1 (555) 123-4567
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
