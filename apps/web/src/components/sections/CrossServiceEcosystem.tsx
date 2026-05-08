"use client";
/* eslint-disable @next/next/no-img-element */
import { serviceEcosystemAssets } from "@/lib/figma-assets";
import { icons } from "@/lib/icons";
import { Fragment, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Icons (from Figma export, kept inline so they scale with parent)    */
/* ------------------------------------------------------------------ */

function StreamlineUltimateSeoSearchGraph({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={className ?? "relative size-[24px]"}>
      <img
        alt=""
        aria-hidden="true"
        className="block size-full"
        src={icons.seo}
      />
    </div>
  );
}

function StreamlinePlumpBrowserWebsite1({ className }: { className?: string }) {
  return (
    <div className={className ?? "relative size-[48px]"}>
      <img
        alt=""
        aria-hidden="true"
        className="block size-full"
        src={icons.webDesign}
      />
    </div>
  );
}

function SiAiSearchLine({ className }: { className?: string }) {
  return (
    <div className={className ?? "relative size-[48px]"}>
      <div className="absolute inset-[12.5%]">
        <div className="absolute inset-[-2.08%]">
          <img
            alt=""
            aria-hidden="true"
            className="block max-w-none size-full"
            src={serviceEcosystemAssets.imgVector}
          />
        </div>
      </div>
      <div className="absolute inset-[35.94%_44.27%_44.27%_35.94%]">
        <div className="absolute inset-[-7.89%]">
          <img
            alt=""
            aria-hidden="true"
            className="block max-w-none size-full"
            src={serviceEcosystemAssets.imgVector1}
          />
        </div>
      </div>
    </div>
  );
}

function MynauiMousePointerClick({ className }: { className?: string }) {
  return (
    <div className={className ?? "relative size-[48px]"}>
      <div className="absolute inset-[12.5%]">
        <div className="absolute inset-[-2.08%]">
          <img
            alt=""
            aria-hidden="true"
            className="block max-w-none size-full"
            src={serviceEcosystemAssets.imgVector2}
          />
        </div>
      </div>
      <div className="absolute inset-[12.5%_32.38%_31.86%_12.5%]">
        <div className="absolute inset-[-2.81%_-2.83%]">
          <img
            alt=""
            aria-hidden="true"
            className="block max-w-none size-full"
            src={serviceEcosystemAssets.imgVector3}
          />
        </div>
      </div>
    </div>
  );
}

function MarketingAdvertisingIcon({ className }: { className?: string }) {
  return (
    <div className={className ?? "relative size-[40px] overflow-clip"}>
      <div className="absolute inset-[7.16%_0]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup2}
        />
      </div>
      <div className="absolute inset-[21.48%_7.16%_75.17%_7.16%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup3}
        />
      </div>
      <div className="absolute inset-[32.21%_32.21%_19.69%_19.69%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup4}
        />
      </div>
      <div className="absolute inset-[50.11%_14.32%_46.53%_71.59%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup5}
        />
      </div>
      <div className="absolute inset-[39.37%_17.9%_53.69%_71.59%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup6}
        />
      </div>
      <div className="absolute inset-[57.27%_17.9%_35.79%_71.59%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup7}
        />
      </div>
    </div>
  );
}

function AdvertisingDiscountIcon({ className }: { className?: string }) {
  return (
    <div className={className ?? "relative size-[40px] overflow-clip"}>
      <div className="absolute inset-[3.13%_3.13%_46.59%_40.63%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgVector5}
        />
      </div>
      <div className="absolute inset-[37.49%_32.81%_3.12%_3.13%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup8}
        />
      </div>
      <div className="absolute inset-[9.38%_18.75%_65.62%_56.25%]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgGroup9}
        />
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <div className="relative size-[24px]">
      <img
        alt=""
        aria-hidden="true"
        className="block size-full"
        src={icons.arrowRight}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data — the carousel rotates through this single master list.       */
/* ------------------------------------------------------------------ */

type Service = {
  id: string;
  title: string;
  description: string;
  /** rendered inside the 84px circle outline at right */
  icon: ReactNode;
};

const services: Service[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "We design integrated strategies that connect technology with marketing execution, driving measurable visibility and customer engagement.",
    icon: (
      <div className="relative shrink-0 size-[48px]">
        <img
          alt=""
          aria-hidden="true"
          className="block size-full"
          src={icons.digitalMarketing}
        />
      </div>
    ),
  },
  {
    id: "web-design-development",
    title: "Web Design & Development",
    description:
      "We craft high‑performance websites and platforms with secure, modular architecture, ensuring seamless long‑term operation and brand consistency.",
    icon: (
      <StreamlinePlumpBrowserWebsite1 className="relative shrink-0 size-[48px]" />
    ),
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    description:
      "We engineer SEO systems that combine technical precision with AI‑driven visibility, ensuring your brand ranks in both traditional and generative search.",
    icon: (
      <StreamlineUltimateSeoSearchGraph className="relative shrink-0 size-[24px]" />
    ),
  },
  {
    id: "ppc",
    title: "Pay Per Click Marketing",
    description:
      "We manage PPC campaigns across Google, YouTube, and programmatic channels, optimizing spend for maximum qualified traffic and ROI.",
    icon: <MynauiMousePointerClick className="relative shrink-0 size-[48px]" />,
  },
  {
    id: "ai-search",
    title: "AI & Search Visibility",
    description:
      "We specialize in AI SEO, LLM optimization, and visibility tracking, helping businesses dominate AI‑powered search environments like ChatGPT and Gemini.",
    icon: <SiAiSearchLine className="relative shrink-0 size-[48px]" />,
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "We build and manage social ecosystems that strengthen brand presence, foster engagement, and align with your growth objectives.",
    icon: (
      <MarketingAdvertisingIcon className="relative shrink-0 size-[40px] overflow-clip" />
    ),
  },
  {
    id: "social-media-advertising",
    title: "Social Media Advertising",
    description:
      "We run targeted ad campaigns across Facebook, LinkedIn, Twitter, and Instagram, converting attention into measurable business outcomes.",
    icon: (
      <AdvertisingDiscountIcon className="relative shrink-0 size-[40px] overflow-clip" />
    ),
  },
  {
    id: "link-building",
    title: "Link Building",
    description:
      "We execute digital PR outreach and authoritative link strategies that boost domain authority and strengthen long‑term search performance.",
    icon: (
      <div className="relative shrink-0 size-[40px]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={serviceEcosystemAssets.imgLinkSvgrepoCom1}
        />
      </div>
    ),
  },
  {
    id: "ecommerce-marketing",
    title: "eCommerce Marketing",
    description:
      "We optimize eCommerce platforms with SEO, PPC, and custom storefront design, ensuring scalable growth and seamless customer journeys.",
    icon: (
      <div className="relative shrink-0 size-[40px] overflow-clip">
        <div className="absolute inset-[5.47%]">
          <img
            alt=""
            aria-hidden="true"
            className="absolute block inset-0 max-w-none size-full"
            src={serviceEcosystemAssets.img12Site}
          />
        </div>
      </div>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Card + Arrow primitives                                             */
/* ------------------------------------------------------------------ */

function ServiceCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="bg-[#333] border border-transparent flex gap-3 sm:gap-[12px] items-start justify-end p-6 sm:p-8 lg:p-[49px] rounded-[24px] lg:rounded-[32px] shrink-0 w-full lg:w-[696px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      <div className="flex-1 min-w-px relative">
        <div className="flex flex-1 flex-col gap-3 lg:gap-[16px] items-start min-w-px">
          <h3 className="font-display font-extrabold leading-[24px] lg:leading-[28px] text-[18px] lg:text-[20px] text-white w-full">
            {title}
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#a0a7b8] w-full">
            {description}
          </p>
        </div>
      </div>
      <div className="border border-[#a0a7b8] border-solid rounded-[48px] shrink-0 size-[56px] sm:size-[64px] lg:size-[84px] grid place-items-center">
        {icon}
      </div>
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  const flipped = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={flipped ? "Show previous services" : "Show next services"}
      className="flex items-center justify-center shrink-0 rounded-[48px] cursor-pointer transition-opacity disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2"
    >
      <div className={flipped ? "-scale-y-100 rotate-180" : ""}>
        <div className="border-2 border-[#d735ff] border-solid flex items-center justify-center rounded-[48px] size-[48px]">
          <ArrowRightIcon />
        </div>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const VISIBLE_COUNT = 3;

export function CrossServiceEcosystem() {
  const [startIndex, setStartIndex] = useState(0);
  const maxIndex = Math.max(0, services.length - VISIBLE_COUNT);
  const canPrev = startIndex > 0;
  const canNext = startIndex < maxIndex;
  const visible = services.slice(startIndex, startIndex + VISIBLE_COUNT);

  const handlePrev = () => setStartIndex((s) => Math.max(0, s - 1));
  const handleNext = () => setStartIndex((s) => Math.min(maxIndex, s + 1));

  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center pt-16 lg:pt-[100px] rounded-tl-[64px] rounded-tr-[64px] w-full">
      <div className="flex flex-col gap-10 lg:gap-[48px] items-center w-full">
        {/* Heading */}
        <div className="flex flex-col gap-4 lg:gap-[24px] items-center max-w-full lg:w-[672px] w-full px-6 lg:px-0">
          <h2 className="font-display font-extrabold leading-[1.2] text-[28px] sm:text-[32px] lg:text-[36px] text-[#0f0f0f] text-center w-full">
            Our Core Service Ecosystem
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[#333] text-[14px] lg:text-[16px] text-center w-full">
            We provide end‑to‑end technology and digital marketing services
            structured around long‑term ownership, scalability, and measurable
            growth.
          </p>
        </div>

        {/* MOBILE / TABLET: render every service stacked. The carousel
            pagination doesn't make sense on small screens because there's
            no room for prev/next arrows alongside cards, so users would
            be unable to reach services 4–9. Showing all 9 stacked is
            the cleanest mobile pattern. */}
        <div className="flex flex-col gap-4 sm:gap-6 items-stretch w-full px-6 lg:hidden">
          {services.map((card) => (
            <ServiceCard
              key={card.id}
              title={card.title}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </div>

        {/* DESKTOP: 3-card carousel with prev/next arrows BETWEEN visible
            cards (per Figma). Hidden below lg. */}
        <div
          className="hidden lg:flex gap-[24px] items-center justify-center overflow-clip w-full"
          aria-live="polite"
        >
          {visible.map((card, i) => (
            <Fragment key={card.id}>
              <ServiceCard
                title={card.title}
                description={card.description}
                icon={card.icon}
              />
              {i === 0 && (
                <ArrowButton
                  direction="prev"
                  onClick={handlePrev}
                  disabled={!canPrev}
                />
              )}
              {i === 1 && (
                <ArrowButton
                  direction="next"
                  onClick={handleNext}
                  disabled={!canNext}
                />
              )}
            </Fragment>
          ))}
        </div>

        {/* CTA */}
        <button
          type="button"
          className="bg-[#0f0f0f] flex flex-col items-center justify-center px-6 py-4 sm:px-[32px] sm:py-[20px] mx-6 lg:mx-0 rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 w-[calc(100%-3rem)] sm:w-auto"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[14px] sm:text-[16px] text-center text-white">
            Book a System Consultation
          </span>
        </button>
      </div>
    </div>
  );
}
