"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { systemsAssets } from "@/lib/figma-assets";
import { icons } from "@/lib/icons";

type CardLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** wraps the img in an overflow-clip box (used for the AWS logo bleed) */
  overflowClip?: boolean;
  /** for square icon-style logos that should fit object-cover */
  cover?: boolean;
};

type SystemCard = {
  title: string;
  description: string;
  /** icon shown inside a circular outlined avatar; if omitted use rawIcon */
  iconSrc?: string;
  iconWidth?: number;
  iconHeight?: number;
  /** full 48x48 image used as the avatar (no outlined ring) */
  rawIcon?: string;
  logos: CardLogo[];
};

const cards: SystemCard[] = [
  {
    title: "Cloud Infrastructure",
    description:
      "We design and manage secure, scalable cloud environments that ensure stability, performance, and long‑term growth for mission‑critical systems.",
    iconSrc: systemsAssets.imgContainer,
    iconWidth: 22,
    iconHeight: 16,
    logos: [
      {
        src: icons.aws,
        alt: "Amazon Web Services",
        width: 53,
        height: 32,
        overflowClip: true,
      },
      {
        src: systemsAssets.imgGroup1,
        alt: "Google Cloud",
        width: 46,
        height: 42,
      },
      {
        src: systemsAssets.imgImage21,
        alt: "Microsoft Azure",
        width: 110,
        height: 32,
        cover: true,
      },
    ],
  },
  {
    title: "Business Operations",
    description:
      "We streamline and digitize core business processes, driving efficiency, productivity, and data‑driven decision‑making across organizations.",
    iconSrc: systemsAssets.imgContainer1,
    iconWidth: 18,
    iconHeight: 18,
    logos: [
      { src: systemsAssets.imgImage22, alt: "HubSpot", width: 73, height: 32, cover: true },
      { src: systemsAssets.imgImage23, alt: "HighLevel", width: 109, height: 32, cover: true },
      { src: systemsAssets.imgImage24, alt: "Asana", width: 141, height: 32, cover: true },
      {
        src: systemsAssets.imgSalesforceIdN3OdcTg11,
        alt: "Salesforce",
        width: 69,
        height: 48,
        cover: true,
      },
      {
        src: systemsAssets.imgClickUpIdlDKcAhpa11,
        alt: "ClickUp",
        width: 132,
        height: 32,
        cover: true,
      },
      {
        src: systemsAssets.imgNotionLogo11,
        alt: "Notion",
        width: 92,
        height: 32,
        cover: true,
      },
      {
        src: systemsAssets.imgIdPZnd2WSLogos1,
        alt: "monday.com",
        width: 64,
        height: 32,
        cover: true,
      },
      { src: systemsAssets.imgImage27, alt: "Slack", width: 48, height: 48, cover: true },
      { src: systemsAssets.imgImage26, alt: "Zapier", width: 94, height: 32, cover: true },
    ],
  },
  {
    title: "Financial & Payments",
    description:
      "We build and operate compliant, high‑performance payment solutions that enable fast, secure transactions in high‑stakes industries.",
    iconSrc: systemsAssets.imgContainer2,
    iconWidth: 22,
    iconHeight: 16,
    logos: [
      { src: systemsAssets.imgImage28, alt: "Stripe", width: 77, height: 32, cover: true },
      { src: systemsAssets.imgImage29, alt: "PayPal", width: 120, height: 32, cover: true },
    ],
  },
  {
    title: "Communication & Support",
    description:
      "We deliver integrated communication and support systems that enhance customer engagement and ensure seamless user experiences.",
    rawIcon: systemsAssets.imgOverlay,
    logos: [
      { src: systemsAssets.imgImage30, alt: "Twilio", width: 45, height: 48, cover: true },
      { src: systemsAssets.imgImage31, alt: "Intercom", width: 48, height: 48, cover: true },
      { src: systemsAssets.imgImage33, alt: "Zendesk", width: 48, height: 48, cover: true },
    ],
  },
];

function ToggleIcon({ expanded }: { expanded: boolean }) {
  return (
    <div className="bg-[#0f0f0f] flex items-center justify-center rounded-[12px] shrink-0 size-[48px]">
      <img
        alt=""
        aria-hidden="true"
        src={expanded ? icons.minus : icons.plus}
        width={24}
        height={24}
        className="size-6"
      />
    </div>
  );
}

function CardAvatar({ card }: { card: SystemCard }) {
  if (card.rawIcon) {
    return (
      <div className="relative shrink-0 size-[48px]">
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={card.rawIcon}
        />
      </div>
    );
  }
  return (
    <div className="border border-[#0f0f0f] border-solid flex items-center justify-center rounded-[48px] shrink-0 size-[48px]">
      <div
        className="relative shrink-0"
        style={{
          width: `${card.iconWidth ?? 24}px`,
          height: `${card.iconHeight ?? 24}px`,
        }}
      >
        <img
          alt=""
          aria-hidden="true"
          className="absolute block inset-0 max-w-none size-full"
          src={card.iconSrc}
        />
      </div>
    </div>
  );
}

export function SystemsWeCommand() {
  // Per Figma node 581:5380, "Cloud Infrastructure" (index 0) is the only
  // card expanded by default; the rest start collapsed with a + icon.
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center px-6 md:px-12 lg:px-[80px] py-16 lg:py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-[64px] items-start justify-center w-full">
        {/* Left column: heading, hero video, intro paragraph */}
        <div className="flex flex-1 flex-col gap-6 lg:gap-[32px] items-start min-w-px w-full">
          <div className="flex flex-col gap-[24px] items-start max-w-full lg:w-[672px] w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[28px] lg:text-[36px] text-[#0f0f0f]">
              Systems We Command
            </h2>
          </div>
          <div className="relative h-[220px] sm:h-[300px] lg:h-[400px] overflow-hidden rounded-br-[32px] rounded-tl-[32px] lg:rounded-br-[48px] lg:rounded-tl-[48px] w-full">
            <video
              className="absolute inset-0 size-full object-cover pointer-events-none"
              src="/videos/clean-corporate-animation.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
          <p className="font-sans font-normal leading-[1.6] text-[#333] text-[14px] lg:text-[16px] w-full">
            A professional system must integrate seamlessly with the world&rsquo;s most powerful
            tools. We specialize in deep-API integration for mission-critical environments.
          </p>
        </div>

        {/* Right column: accordion-style cards + CTA */}
        <div className="flex flex-1 flex-col gap-8 lg:gap-[48px] items-start justify-center min-w-px lg:pt-[64px]">
          <div className="flex flex-col gap-4 lg:gap-[24px] items-start w-full">
            {cards.map((card, index) => {
              const expanded = expandedIndex === index;
              const panelId = `system-card-panel-${index}`;
              return (
                <article
                  key={card.title}
                  className="border-[#0f0f0f] border-b border-solid flex flex-col gap-[16px] items-start pb-[24px] w-full"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setExpandedIndex(expanded ? null : index)}
                    className="flex gap-[12px] items-start w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 rounded-sm"
                  >
                    <div className="flex flex-1 flex-col items-start min-w-px">
                      <div className="flex gap-[12px] items-start w-full">
                        <CardAvatar card={card} />
                        <div className="flex flex-1 flex-col items-start min-w-px pt-[12px]">
                          <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-[#0f0f0f] w-full">
                            {card.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <ToggleIcon expanded={expanded} />
                  </button>

                  {/*
                    Animated panel — uses CSS grid 1fr/0fr trick so the
                    body can transition smoothly between its natural
                    height and zero without measuring it. The inner
                    `min-h-0 overflow-hidden` is required for the grid
                    track to actually clamp the content.
                  */}
                  <div
                    id={panelId}
                    role="region"
                    aria-hidden={!expanded}
                    className={`grid w-full transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="font-sans font-normal leading-[1.6] text-[#333] text-[14px] lg:text-[16px] pt-[12px] w-full">
                        {card.description}
                      </p>

                      <div className="flex flex-wrap gap-x-[24px] gap-y-[16px] items-center pt-[16px] w-full">
                        {card.logos.map((logo) => (
                          <div
                            key={logo.src}
                            className={`relative shrink-0 ${logo.overflowClip ? "overflow-clip" : ""}`}
                            style={{ width: `${logo.width}px`, height: `${logo.height}px` }}
                          >
                            <img
                              alt={logo.alt}
                              className={`absolute inset-0 max-w-none size-full ${
                                logo.cover ? "object-contain pointer-events-none" : ""
                              }`}
                              src={logo.src}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[24px] py-[16px] sm:px-[32px] sm:py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 w-full sm:w-auto"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Book a System Consultation
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
