"use client";
import { icons } from "@/lib/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Navbar — the main header (logo + nav links + "Get a Proposal" CTA)
 * inside the rounded hero frame (Figma node 584:13315).
 *
 * Per Figma:
 *  - Inner container: `max-w-[1280px]`, `py-[16px]` (fixed, no responsive)
 *  - Outer wrapper has no horizontal padding; the inner container
 *    centers itself via `items-center` on the outer + `max-w-[1280px]`
 *    on the inner. Same rail every section uses.
 *  - Active nav item (current section's parent) renders with the
 *    `#d735ff → #008adf` gradient applied to BOTH the label and the
 *    chevron. The chevron tint is achieved with a CSS mask: a gradient
 *    div is shaped by the chevron SVG, so a single icon asset works for
 *    both the white and the gradient state.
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
 *
 * Both `Services` and `About` are click-to-open dropdowns. They're
 * mutually exclusive — opening one closes the other — and the outside-
 * click handler closes whichever is open if the click lands outside
 * either trigger or panel.
 */

type MenuItem = {
  label: string;
  href: string;
  /**
   * Sub-menu shown as a fly-out panel to the right of the parent panel
   * when this item is hovered or focused. Click on the parent label
   * still navigates to its overview page; the fly-out is purely
   * supplementary discovery for desktop pointer + keyboard users (touch
   * users discover the same items through the on-page card grid on the
   * parent service page).
   */
  children?: readonly { label: string; href: string }[];
};
type MenuKey = "services" | "about";

const servicesMenu: readonly MenuItem[] = [
  {
    label: "Web Design & Development",
    href: "/services/web-design-and-development",
    children: [
      // Trailing "Services" suffix dropped only in this navbar fly-out
      // — the parent "Services" menu item already supplies that context,
      // and the verbose names wrap onto a second line in the panel.
      // The card grid + page metadata keep the full "X Services" names
      // for standalone-context readability.
      {
        label: "Branding",
        href: "/services/web-design-and-development/branding-services",
      },
      {
        label: "Custom Website Design",
        href: "/services/web-design-and-development/custom-website-design-services",
      },
      {
        label: "WordPress Website Design",
        href: "/services/web-design-and-development/wordpress-website-design-services",
      },
      {
        label: "Web Hosting",
        href: "/services/web-design-and-development/web-hosting-services",
      },
      {
        label: "ADA Compliance",
        href: "/services/web-design-and-development/ada-compliance-services",
      },
    ],
  },
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    children: [
      // Same convention as the WD fly-out: drop the redundant parent
      // prefix so labels read tightly within the panel ("Strategy
      // Development" rather than "Digital Marketing Strategy Development").
      // The CMS + on-page card grid keep the verbose names for context
      // when the parent isn't visible.
      {
        label: "Strategy Development",
        href: "/services/digital-marketing/strategy-development",
      },
      {
        label: "Franchise",
        href: "/services/digital-marketing/franchise",
      },
      {
        label: "Enterprise",
        href: "/services/digital-marketing/enterprise",
      },
    ],
  },
  {
    label: "Search Engine Optimization",
    href: "/services/search-engine-optimization",
    children: [
      // Same convention as the WD + DM fly-outs: drop the "Search
      // Engine Optimization" prefix so labels read tightly inside
      // the panel ("Local SEO" rather than "Local Search Engine
      // Optimization"). Page metadata + the on-page card grid keep
      // the verbose names for standalone-context readability.
      {
        label: "Local SEO",
        href: "/services/search-engine-optimization/local-search-engine-optimization",
      },
      {
        label: "Technical SEO",
        href: "/services/search-engine-optimization/technical-seo",
      },
      {
        label: "AI SEO",
        href: "/services/search-engine-optimization/ai-seo",
      },
      {
        label: "Franchise SEO",
        href: "/services/search-engine-optimization/franchise-seo",
      },
      {
        label: "Enterprise SEO",
        href: "/services/search-engine-optimization/enterprise-seo",
      },
      {
        label: "SEO Audit",
        href: "/services/search-engine-optimization/search-engine-optimization-audit",
      },
      {
        label: "Franchise SEO Audit",
        href: "/services/search-engine-optimization/franchise-seo-audit",
      },
      {
        label: "Enterprise SEO Audit",
        href: "/services/search-engine-optimization/enterprise-seo-audit",
      },
    ],
  },
  {
    label: "Pay Per Click Marketing",
    href: "/services/pay-per-click-marketing",
    children: [
      // Same convention as the WD + DM + SEO fly-outs: drop the "PPC"
      // / "Pay Per Click" parent prefix so labels read tightly inside
      // the panel ("Search Engine Marketing" rather than "PPC Search
      // Engine Marketing"). Page metadata + on-page card grids keep
      // the verbose names for standalone-context readability.
      {
        label: "Search Engine Marketing",
        href: "/services/pay-per-click-marketing/search-engine-marketing",
      },
      {
        label: "Google Ads Management",
        href: "/services/pay-per-click-marketing/google-ads-management-services",
      },
      {
        label: "YouTube Advertising",
        href: "/services/pay-per-click-marketing/youtube-advertising",
      },
      {
        label: "Programmatic Advertising",
        href: "/services/pay-per-click-marketing/programmatic-advertising",
      },
      {
        label: "Lead Generation",
        href: "/services/pay-per-click-marketing/lead-generation-services",
      },
      {
        label: "Franchise PPC",
        href: "/services/pay-per-click-marketing/franchise-ppc-marketing",
      },
      {
        label: "Enterprise PPC",
        href: "/services/pay-per-click-marketing/enterprise-ppc-marketing",
      },
    ],
  },
  {
    label: "AI & Search Visibility",
    href: "/services/ai-search-visibility",
    children: [
      // Same convention as the other fly-outs: drop the redundant
      // parent prefix so labels read tightly inside the panel
      // ("AI Brand Visibility Audit" rather than "AI & Search
      // Visibility — AI Brand Visibility Audit"). The CMS + on-page
      // card grid keep the verbose names for context.
      {
        label: "Generative Engine, LLM & AI SEO",
        href: "/services/ai-search-visibility/generative-engine-llm-ai-seo",
      },
      {
        label: "AI & LLM Visibility Tracking",
        href: "/services/ai-search-visibility/ai-llm-visibility-tracking",
      },
      {
        label: "AI Brand Visibility Audit",
        href: "/services/ai-search-visibility/ai-brand-visibility-audit",
      },
    ],
  },
  {
    label: "Social Media Marketing",
    href: "/services/social-media-marketing",
    children: [
      // Same convention as the other fly-outs: drop the redundant
      // "Social Media" prefix where it would read as repetition inside
      // the panel ("Management" rather than "Social Media Management").
      // The CMS + on-page card grid keep the verbose names for context.
      {
        label: "Social Media Management",
        href: "/services/social-media-marketing/social-media-management",
      },
      {
        label: "Brand Management",
        href: "/services/social-media-marketing/social-media-brand-management",
      },
      {
        label: "Franchise Social Media",
        href: "/services/social-media-marketing/franchise-social-media-marketing",
      },
      {
        label: "Enterprise Social Media",
        href: "/services/social-media-marketing/enterprise-social-media-marketing",
      },
    ],
  },
  {
    label: "Social Media Advertising",
    href: "/services/social-media-advertising",
    children: [
      // Same convention as sibling fly-outs: drop the redundant
      // "Advertising" suffix where it would read as repetition inside
      // the panel. The CMS + on-page card grid keep the verbose names
      // for context.
      {
        label: "Facebook Advertising",
        href: "/services/social-media-advertising/facebook-advertising",
      },
      {
        label: "Instagram Advertising",
        href: "/services/social-media-advertising/instagram-advertising",
      },
      {
        label: "Twitter (X) Advertising",
        href: "/services/social-media-advertising/twitter-x-advertising",
      },
      {
        label: "LinkedIn Advertising",
        href: "/services/social-media-advertising/linkedin-advertising",
      },
    ],
  },
  {
    label: "Link Building",
    href: "/services/link-building",
    children: [
      { label: "Digital PR", href: "/services/link-building/digital-pr" },
      {
        label: "HARO Link Building",
        href: "/services/link-building/haro-link-building",
      },
    ],
  },
  {
    label: "eCommerce Marketing",
    href: "/services/ecommerce-marketing",
    children: [
      {
        label: "eCommerce SEO",
        href: "/services/ecommerce-marketing/ecommerce-seo",
      },
      {
        label: "eCommerce PPC",
        href: "/services/ecommerce-marketing/ecommerce-ppc",
      },
      {
        label: "eCommerce Optimization",
        href: "/services/ecommerce-marketing/ecommerce-optimization",
      },
      {
        label: "Shopify SEO",
        href: "/services/ecommerce-marketing/shopify-seo",
      },
      {
        label: "Shopify Web Design",
        href: "/services/ecommerce-marketing/shopify-web-design",
      },
      {
        label: "eCommerce Website Design",
        href: "/services/ecommerce-marketing/ecommerce-website-design",
      },
    ],
  },
];

const aboutMenu: readonly MenuItem[] = [
  { label: "How We Operate", href: "/about/how-we-operate" },
  { label: "Industries We Support", href: "/about/industries-we-support" },
  { label: "Long-Term Vision", href: "/about/long-term-vision" },
  { label: "Our Values", href: "/about/our-values" },
  { label: "What We Build", href: "/about/what-we-build" },
  { label: "Who We Are", href: "/about/who-we-are" },
];

/**
 * Chevron rendered as a CSS mask, so the same arrow icon can read
 * either solid white (default state) or as the brand gradient (active
 * state) without needing a second asset.
 */
function NavChevron({
  active = false,
  rotated = false,
}: {
  active?: boolean;
  rotated?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`block size-6 shrink-0 transition-transform duration-300 ${
        active ? "bg-gradient-to-r from-[#d735ff] to-[#008adf]" : "bg-white"
      } ${rotated ? "rotate-180" : ""}`}
      style={{
        WebkitMaskImage: `url(${icons.arrowDown})`,
        maskImage: `url(${icons.arrowDown})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

function NavDropdown({
  triggerRef,
  label,
  menuId,
  items,
  isOpen,
  isActive,
  onToggle,
  onClose,
  panelWidth = "w-[240px]",
}: {
  triggerRef: React.RefObject<HTMLDivElement | null>;
  label: string;
  menuId: string;
  items: readonly MenuItem[];
  isOpen: boolean;
  isActive: boolean;
  onToggle: () => void;
  onClose: () => void;
  panelWidth?: string;
}) {
  const pathname = usePathname();
  return (
    <div ref={triggerRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-current={isActive ? "page" : undefined}
        className="flex gap-[4px] items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08] rounded-[8px]"
      >
        <span
          className={
            isActive
              ? "bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] font-sans font-semibold leading-[20px] text-[14px] text-transparent whitespace-nowrap"
              : "font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap"
          }
        >
          {label}
        </span>
        <NavChevron active={isActive} rotated={isOpen} />
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className={`subservices-enter absolute left-0 top-[calc(100%+12px)] z-50 ${panelWidth} backdrop-blur-[42px] bg-[rgba(51,51,51,0.85)] border border-[rgba(198,198,204,0.1)] rounded-[16px] shadow-[0px_24px_48px_0px_rgba(25,28,30,0.2)] p-[8px]`}
        >
          <ul className="flex flex-col">
            {items.map((item) => (
              <li
                key={item.label}
                role="none"
                className={item.children ? "group/item relative" : undefined}
              >
                <Link
                  href={item.href}
                  role="menuitem"
                  aria-haspopup={item.children ? "menu" : undefined}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={onClose}
                  className={`flex items-center gap-[8px] px-[12px] py-[10px] rounded-[8px] font-sans font-normal text-[14px] leading-[20px] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:bg-white/10 ${
                    pathname === item.href
                      ? "bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] text-transparent font-semibold"
                      : "text-white"
                  }`}
                >
                  <span className="flex-1">{item.label}</span>
                  {item.children && (
                    <span
                      aria-hidden="true"
                      className="block size-[16px] shrink-0 -rotate-90 bg-white/70"
                      style={{
                        WebkitMaskImage: `url(${icons.arrowDown})`,
                        maskImage: `url(${icons.arrowDown})`,
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                      }}
                    />
                  )}
                </Link>
                {item.children && (
                  /* Fly-out: hidden by default, revealed when the row is
                     hovered or any descendant link gets focus. The 8px
                     left offset bridges the gap so the cursor can travel
                     into the sub-panel without losing hover. Pointer-events
                     stay enabled so users can mouse into the children. */
                  <div
                    role="menu"
                    aria-label={item.label}
                    className="hidden group-hover/item:block group-focus-within/item:block absolute left-[calc(100%+8px)] top-0 z-10 w-[280px] backdrop-blur-[42px] bg-[rgba(51,51,51,0.85)] border border-[rgba(198,198,204,0.1)] rounded-[16px] shadow-[0px_24px_48px_0px_rgba(25,28,30,0.2)] p-[8px]"
                  >
                    <ul className="flex flex-col">
                      {item.children.map((child) => (
                        <li key={child.label} role="none">
                          <Link
                            href={child.href}
                            role="menuitem"
                            aria-current={
                              pathname === child.href ? "page" : undefined
                            }
                            onClick={onClose}
                            className={`block px-[12px] py-[10px] rounded-[8px] font-sans font-normal text-[14px] leading-[20px] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:bg-white/10 ${
                              pathname === child.href
                                ? "bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] text-transparent font-semibold"
                                : "text-white"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isServicesActive = pathname?.startsWith("/services") ?? false;
  const isAboutActive = pathname?.startsWith("/about") ?? false;

  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLDivElement | null>(null);

  // Close whichever menu is open on outside click or Escape. The
  // outside-click handler considers both triggers/panels — clicking
  // the OTHER trigger lets that handler's onClick win first (toggling
  // openMenu to the other key), so this handler only fires when the
  // click misses both refs.
  useEffect(() => {
    if (!openMenu) return;
    const handlePointer = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      const inside =
        servicesRef.current?.contains(target) ||
        aboutRef.current?.contains(target);
      if (!inside) setOpenMenu(null);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [openMenu]);

  const toggleMenu = (key: MenuKey) =>
    setOpenMenu((current) => (current === key ? null : key));

  return (
    /* `relative z-50` keeps the dropdowns above the hero's frosted
       Contact Us card. The card uses `backdrop-blur`, which opens its
       own stacking context — without an explicit z on the navbar, the
       later sibling (Hero) renders on top of any popover regardless of
       the popover's own z-index. */
    <div className="relative z-50 flex flex-col items-center w-full drop-shadow-[0px_10px_15px_rgba(11,15,25,0.04)]">
      <div className="flex items-center justify-between max-w-[1280px] py-[16px] w-full">
        {/* Logo */}
        <Link href="/" className="flex gap-[8px] items-center shrink-0">
          <span className="font-sans font-bold leading-[28px] text-[24px] text-white tracking-[-0.5px] whitespace-nowrap">
            WellsGroup
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex gap-[32px] items-center justify-center shrink-0">
          {/* Services — click-to-open dropdown */}
          <NavDropdown
            triggerRef={servicesRef}
            label="Services"
            menuId="services-menu"
            items={servicesMenu}
            isOpen={openMenu === "services"}
            isActive={isServicesActive}
            onToggle={() => toggleMenu("services")}
            onClose={() => setOpenMenu(null)}
            panelWidth="w-[280px]"
          />

          {/* Case Studies — inert until those pages exist */}
          <button
            type="button"
            className="flex gap-[4px] items-center cursor-pointer"
          >
            <span className="font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap">
              Case Studies
            </span>
            <NavChevron />
          </button>

          {/* About — click-to-open dropdown */}
          <NavDropdown
            triggerRef={aboutRef}
            label="About"
            menuId="about-menu"
            items={aboutMenu}
            isOpen={openMenu === "about"}
            isActive={isAboutActive}
            onToggle={() => toggleMenu("about")}
            onClose={() => setOpenMenu(null)}
          />

          <Link
            href="/contact-us"
            aria-current={pathname === "/contact-us" ? "page" : undefined}
            className={
              pathname === "/contact-us"
                ? "bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] font-sans font-semibold leading-[20px] text-[14px] text-transparent whitespace-nowrap"
                : "font-sans font-semibold leading-[20px] text-[14px] text-white whitespace-nowrap"
            }
          >
            Contact Us
          </Link>
        </nav>

        {/* CTA: "Get a Proposal" — solid #d735ff border, gradient text
            (#d735ff → #008adf) clipped to the glyphs via bg-clip-text. */}
        <div className="flex gap-[24px] items-center py-px shrink-0">
          <button
            type="button"
            className="border-2 border-[#d735ff] flex flex-col items-center justify-center px-[24px] py-[14px] rounded-[100px] cursor-pointer transition-colors hover:bg-[#d735ff]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
          >
            <span className="bg-gradient-to-r from-[#d735ff] to-[#008adf] bg-clip-text font-sans font-semibold leading-[20px] text-[14px] text-center text-transparent whitespace-nowrap">
              Get a Proposal
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
