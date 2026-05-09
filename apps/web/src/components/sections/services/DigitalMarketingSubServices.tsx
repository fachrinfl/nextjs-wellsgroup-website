/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";
import Link from "next/link";

/**
 * Sub-services grid for the Digital Marketing parent page.
 *
 * Visually identical to `WebDesignSubServices` (cream surface, 24px-padded
 * white cards, dark titles with the gradient hover treatment) so a visitor
 * gets the same rhythm whether they land on /services/web-design-and-development
 * or /services/digital-marketing.
 *
 * Three children — Strategy Development, Franchise, Enterprise — fit one
 * `grid-cols-3` row exactly, so no awkward 4th-card alignment like the WD
 * grid (5 cards = one full row + a 2-card row). Order matches the CMS
 * `Service.order` field so the navbar fly-out and this in-page rail will
 * line up once the navbar pulls from the CMS.
 */

type SubService = {
  label: string;
  href: string;
  description: string;
  iconSrc: string;
};

const subServices: readonly SubService[] = [
  {
    label: "Digital Marketing Strategy Development",
    href: "/services/digital-marketing/strategy-development",
    description:
      "A diagnostic + planning engagement that produces the strategy, channel mix, and operating cadence your marketing team will actually run.",
    iconSrc: icons.aiSearch,
  },
  {
    label: "Franchise Digital Marketing",
    href: "/services/digital-marketing/franchise",
    description:
      "Multi-location marketing for franchise networks — brand consistency at HQ, local-market acquisition at every node, one operating dashboard.",
    iconSrc: icons.socialMediaMarketing,
  },
  {
    label: "Enterprise Digital Marketing",
    href: "/services/digital-marketing/enterprise",
    description:
      "Marketing operated to enterprise standards: governance, compliance, multi-stakeholder review cycles, and the data integrity required at scale.",
    iconSrc: icons.linkBuilding,
  },
];

export function DigitalMarketingSubServices() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col gap-[16px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
            Our Digital Marketing Sub-Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] max-w-[720px] w-full">
            Three specialised digital marketing practices, each engineered as
            an operating system rather than a campaign — owned end-to-end and
            measured against revenue, not vanity metrics.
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
