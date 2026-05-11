/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { icons } from "@/lib/icons";
import Link from "next/link";

/**
 * Footer — Figma node 720:21299.
 *
 * Pixel-perfect against Figma:
 *  - Outer: dark page background (no own bg), `pt-px` for the 1px
 *    overflow seam Figma carries, content centered via `items-center`
 *    on the outer + `max-w-[1280px]` on the inner (matches every other
 *    section in the layout — at 1440 viewport this is identical to
 *    Figma's `px-[80px] w-[1440px]`)
 *  - Inner: `gap-[48px] py-[64px]`
 *  - Top row: `flex gap-[48px] items-start` with 5 fixed-width
 *    `w-[208px]` columns (NOT a grid; per Figma the columns left-align
 *    with extra empty space on the right rather than auto-distributing)
 *  - Brand column: `gap-[12px] h-[244px]`, body text `text-[12px]
 *    leading-[1.4] tracking-[-0.5px]` tertiary
 *  - Other columns: `gap-[16px] h-[244px]` (Services has no fixed
 *    height because it's the longest list)
 *  - H4 column titles: `Inter Tight Semi Bold 16/24` white
 *  - List items: each `h-[24px]` per Figma (we apply `leading-[24px]`
 *    on the link to give a 24px clickable row), `text-[14px]
 *    Inter Regular` tertiary, `whitespace-nowrap`
 *  - Social icons: 5×20px (YouTube 24px), white-tinted SVGs from
 *    `/temp` (copied to `/public/icons/footer-*.svg`)
 *  - Contact icons: 16×16 mail + phone, gray-stroked SVGs from `/temp`
 *  - Bottom row: `border-t border-[rgba(246,244,241,0.25)]` with
 *    `pt-[17px]`, three children spread via `justify-between`:
 *    copyright text, legal links (`gap-[24px]`), payment chip strip
 *    (`bg-[#f8fafc] rounded-[24px] px-[24px] py-[8px] gap-[20px]`)
 */

const aboutLinks = [
  { label: "How We Operate", href: "/about/how-we-operate" },
  { label: "Industries We Support", href: "/about/industries-we-support" },
  { label: "Long-Term Vision", href: "/about/long-term-vision" },
  { label: "Our Values", href: "/about/our-values" },
  { label: "What We Build", href: "/about/what-we-build" },
  { label: "Who We Are", href: "/about/who-we-are" },
] as const;

const serviceLinks = [
  {
    label: "Web Design & Development",
    href: "/services/web-design-and-development",
  },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Search Engine Optimization", href: "#" },
  { label: "Pay Per Click Marketing", href: "#" },
  { label: "AI & Search Visibility", href: "#" },
  { label: "Social Media Marketing", href: "#" },
  { label: "Social Media Advertising", href: "#" },
  { label: "Link Building", href: "#" },
  { label: "eCommerce Marketing", href: "#" },
] as const;

const caseStudies = [
  "Broadway Auto Transport",
  "NRG Transportation",
  "Safeeds Transportation",
  "Transportvibe",
  "Trustline Carriers",
] as const;

const linkClass =
  "block leading-[24px] font-sans font-normal text-[14px] text-[color:#a0a7b8] hover:text-white transition-colors whitespace-nowrap";

export function Footer() {
  return (
    <div className="content-stretch flex flex-col items-center overflow-clip pt-px relative shrink-0 w-full">
      {/* Brand-gradient blur orb */}
      <div
        aria-hidden="true"
        className="absolute bg-gradient-to-r blur-[150px] from-[#d735ff] h-[287px] left-[399.5px] to-[#008adf] top-[554px] w-[641px] pointer-events-none"
      />

      <div className="content-stretch flex flex-col gap-[48px] items-start max-w-[1280px] py-[64px] relative shrink-0 w-full">
        {/* Top row: 4 fixed-width columns spread across the rail */}
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
          {/* Brand column */}
          <div className="content-stretch flex flex-col gap-[12px] h-[244px] items-start relative shrink-0 w-[248px]">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
              <p className="font-sans font-bold leading-[28px] text-[20px] text-white whitespace-nowrap">
                WellsGroup
              </p>
            </div>
            <div className="content-stretch flex items-start relative shrink-0 w-full">
              <p className="flex-[1_0_0] font-sans font-normal leading-[1.4] min-w-px not-italic relative text-[14px] text-[color:#a0a7b8]">
                WellsGroup is a technology operator founded in 2022. We build
                and manage unified digital infrastructures that scale,
                integrating cloud, AI SEO, and business systems to help modern
                commerce thrive.
              </p>
            </div>
            <div className="content-stretch flex gap-[12px] items-center pt-[12px] relative shrink-0">
              <a href="#" aria-label="Facebook" className="shrink-0">
                <img
                  alt=""
                  aria-hidden="true"
                  className="block size-[24px]"
                  src={icons.footerFacebook}
                />
              </a>
              <a href="#" aria-label="LinkedIn" className="shrink-0">
                <img
                  alt=""
                  aria-hidden="true"
                  className="block size-[24px]"
                  src={icons.footerLinkedin}
                />
              </a>
              <a href="#" aria-label="X (Twitter)" className="shrink-0">
                <img
                  alt=""
                  aria-hidden="true"
                  className="block size-[24px]"
                  src={icons.footerXTwitter}
                />
              </a>
              <a href="#" aria-label="Instagram" className="shrink-0">
                <img
                  alt=""
                  aria-hidden="true"
                  className="block size-[24px]"
                  src={icons.footerInstagram}
                />
              </a>
              <a href="#" aria-label="YouTube" className="shrink-0">
                <img
                  alt=""
                  aria-hidden="true"
                  className="block size-[24px]"
                  src={icons.footerYoutube}
                />
              </a>
            </div>
          </div>

          {/* About column */}
          <div className="content-stretch flex flex-col gap-[16px] h-[244px] items-start relative shrink-0 w-[208px]">
            <h3 className="font-['Inter_Tight:Semi_Bold',sans-serif] leading-[24px] text-[16px] text-white whitespace-nowrap">
              About
            </h3>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              {aboutLinks.map((link) => (
                <Link key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services column — taller, 9 items, no fixed h-[244px] per Figma */}
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[208px]">
            <h3 className="font-['Inter_Tight:Semi_Bold',sans-serif] leading-[24px] text-[16px] text-white whitespace-nowrap">
              Services
            </h3>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              {serviceLinks.map((link) => (
                <a key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Case Studies column */}
          <div className="content-stretch flex flex-col gap-[16px] h-[244px] items-start relative shrink-0 w-[208px]">
            <h3 className="font-['Inter_Tight:Semi_Bold',sans-serif] leading-[24px] text-[16px] text-white whitespace-nowrap">
              Case Studies
            </h3>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
              {caseStudies.map((label) => (
                <a key={label} href="#" className={linkClass}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row: copyright + legal links + payment chip strip */}
        <div className="border-[rgba(246,244,241,0.25)] border-solid border-t content-stretch flex items-center justify-between pt-[17px] relative shrink-0 w-full">
          <p className="font-sans font-normal leading-[20px] text-[14px] text-[color:#a0a7b8] whitespace-nowrap">
            © 2026 WellsGroup. All rights reserved.
          </p>
          <div className="content-stretch flex gap-[24px] items-start relative shrink-0">
            <a
              href="/privacy-policy"
              className="font-sans font-normal leading-[20px] text-[14px] text-[color:#a0a7b8] hover:text-white transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              className="font-sans font-normal leading-[20px] text-[14px] text-[color:#a0a7b8] hover:text-white transition-colors whitespace-nowrap"
            >
              Terms of Service
            </a>
            <a
              href="/cookie-policy"
              className="font-sans font-normal leading-[20px] text-[14px] text-[color:#a0a7b8] hover:text-white transition-colors whitespace-nowrap"
            >
              Cookie Policy
            </a>
          </div>
          {/* Payment chip strip — Figma's auto-export gives each chip a
              tiny cropped wrapper (e.g. h-[6px] for Discover) with the
              actual image scaled to ~200% and offset to fake a crop.
              That clips the logo. We render each PNG at a sensible
              height with `w-auto` so it shows in full at its natural
              aspect ratio. Heights chosen to keep relative scale (e.g.
              Mastercard taller than the others because of its wordmark). */}
          <div className="bg-[#f8fafc] relative rounded-[24px] shrink-0">
            <div className="flex gap-[20px] items-center justify-end px-[24px] py-[8px] relative">
              <img
                alt="Visa"
                className="block h-[14px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage9}
              />
              <img
                alt="American Express"
                className="block h-[24px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage13}
              />
              <img
                alt="Apple Pay"
                className="block h-[20px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage11}
              />
              <img
                alt="PayPal"
                className="block h-[18px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage12}
              />
              <img
                alt="Venmo"
                className="block h-[16px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage15}
              />
              <img
                alt="Discover"
                className="block h-[14px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage14}
              />
              <img
                alt="Mastercard"
                className="block h-[30px] w-auto shrink-0 object-contain"
                src={figmaAssets.imgImage10}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
