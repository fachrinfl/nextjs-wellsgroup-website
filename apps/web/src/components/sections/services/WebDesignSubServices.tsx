/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";
import Link from "next/link";

/**
 * Sub-services grid for the Web Design & Development parent page.
 * Mirrors the visual language of the existing service cards (cream
 * surface, dark titles, gradient text on hover) and links into the 5
 * sub-service routes. Reusing icons that already ship in `/public/icons`
 * so this section is design-system-consistent without needing new
 * artwork.
 *
 * Order intentionally matches the navbar fly-out so users get the same
 * visual rhythm whether they discover sub-services through the menu or
 * by scrolling the parent page.
 */

type SubService = {
  label: string;
  href: string;
  description: string;
  iconSrc: string;
};

const subServices: readonly SubService[] = [
  {
    label: "Branding Services",
    href: "/services/web-design-and-development/branding-services",
    description:
      "Engineered visual systems that communicate technical credibility across every digital surface.",
    iconSrc: icons.digitalMarketing,
  },
  {
    label: "Custom Website Design Services",
    href: "/services/web-design-and-development/custom-website-design-services",
    description:
      "Interfaces designed against your specific workflows, integrations, and growth requirements.",
    iconSrc: icons.webDesign,
  },
  {
    label: "WordPress Website Design Services",
    href: "/services/web-design-and-development/wordpress-website-design-services",
    description:
      "Hardened, performant WordPress builds with custom themes and the editorial controls your team needs.",
    iconSrc: icons.ecommerceMarketing,
  },
  {
    label: "Web Hosting Services",
    href: "/services/web-design-and-development/web-hosting-services",
    description:
      "Operationally-managed hosting tuned for the platforms we build — CDN, monitoring, backups, and incident response included.",
    iconSrc: icons.ppcClick,
  },
  {
    label: "ADA Compliance Services",
    href: "/services/web-design-and-development/ada-compliance-services",
    description:
      "Accessibility built into the architecture. Audit, remediate, and certify against WCAG 2.1 AA.",
    iconSrc: icons.seo,
  },
];

export function WebDesignSubServices() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col gap-[16px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
            Our Web Design Sub-Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] max-w-[720px] w-full">
            Five specialized practices under the Web Design & Development
            umbrella, each owned end-to-end and engineered for operational
            durability rather than one-off delivery.
          </p>
        </div>

        <ul className="grid grid-cols-3 gap-[24px] w-full">
          {subServices.map((service) => (
            <li key={service.label} className="flex">
              <Link
                href={service.href}
                className="group flex flex-1 flex-col gap-[16px] bg-white border border-[rgba(15,15,15,0.08)] p-[24px] rounded-[24px] transition-shadow hover:shadow-[0px_24px_48px_0px_rgba(25,28,30,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbfb]"
              >
                <div className="border border-[#0f0f0f] border-solid flex items-center justify-center rounded-[48px] shrink-0 size-[48px]">
                  <img
                    alt=""
                    aria-hidden="true"
                    src={service.iconSrc}
                    className="block size-[24px]"
                  />
                </div>
                <h3 className="font-display font-extrabold leading-[1.3] text-[20px] text-[#0f0f0f] group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#d735ff] group-hover:to-[#008adf] group-hover:text-transparent transition-colors">
                  {service.label}
                </h3>
                <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#333]">
                  {service.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
