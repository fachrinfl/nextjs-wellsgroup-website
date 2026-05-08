/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * The WellsGroup Lifecycle: From Audit to Operation — Figma node
 * 538:5668 (first half).
 *
 * Sits inside the continuous `bg-[#fbfbfb]` panel that starts at
 * <CrossServiceEcosystem /> (rounded TOP) and ends at
 * <OwnershipOverDelivery /> (rounded BOTTOM). This component itself
 * has NO border-radius — the rounding lives on the bookending
 * sections, and the shared cream background is what stitches them
 * together.
 *
 * Layout per Figma:
 *  - Outer `bg-[#fbfbfb] pt-[100px] px-[80px]` (top-only padding;
 *    the spacing to the next section is provided by that section's
 *    own `pt-[100px]`, giving the Figma `gap-[100px]` between blocks)
 *  - Inner stack `gap-[48px] items-start max-w-[1280px]`
 *  - Heading group `gap-[24px] items-start`:
 *    * H2 `Manrope ExtraBold 36/1.2 #0f0f0f`, two lines via explicit
 *      break — "The WellsGroup Lifecycle: \nFrom Audit to Operation"
 *    * Sub copy `Inter Regular 16/1.6 #333` left-aligned
 *  - Cards in a 2×2 grid `grid-cols-2 gap-[48px]`. Each card:
 *    * `bg-[#333] gap-[12px] items-start px-[49px] py-[33px]
 *      rounded-[32px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]`
 *    * Top row: 24×24 mono icon (left) + number `Inter Bold 48/48
 *      #a0a7b8` (right) via `flex justify-between items-center`
 *    * Title `Manrope ExtraBold 24/32` white
 *    * Body `Inter Regular 14/1.6 #a0a7b8`
 *
 * Note: the body copy for phase 01 reproduces a Figma copy bug
 * verbatim (".lyze data flows and bottlenecks" trailing fragment).
 */

type Phase = {
  number: string;
  title: string;
  description: string;
  iconSrc: string;
};

const phases: Phase[] = [
  {
    number: "01",
    title: "System Discovery & Mapping",
    description:
      "We analyze your existing data flows and manual friction points to find the root cause of operational slowdowns.lyze data flows and bottlenecks",
    iconSrc: icons.lifecycleDiscovery,
  },
  {
    number: "02",
    title: "Architectural Roadmap",
    description:
      "We design a scalable blueprint that ensures your technology can grow five times its current size without breaking.",
    iconSrc: icons.lifecycleRoadmap,
  },
  {
    number: "03",
    title: "Deployment & Launch",
    description:
      "We develop and deploy your systems to live production environments, with rigorous testing and zero-latency goals.",
    iconSrc: icons.lifecycleDeployment,
  },
  {
    number: "04",
    title: "Systems Architecture",
    description:
      "Engineering the blueprint for a high-availability technological stack.",
    iconSrc: icons.lifecycleArchitecture,
  },
];

function PhaseCard({ phase }: { phase: Phase }) {
  return (
    <div className="bg-[#333] border border-transparent flex flex-col gap-[12px] items-start min-w-px px-[49px] py-[33px] relative rounded-[32px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      {/* Top row — icon (left) + number (right) */}
      <div className="flex items-center justify-between relative shrink-0 w-full">
        <img
          alt=""
          aria-hidden="true"
          className="block size-[24px] shrink-0"
          src={phase.iconSrc}
        />
        <p className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8] whitespace-nowrap">
          {phase.number}
        </p>
      </div>
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
        {phase.title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8] w-full">
        {phase.description}
      </p>
    </div>
  );
}

export function BicycleAuditToOperation() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center pt-[100px] px-[80px] relative shrink-0 w-full -mt-px">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] relative shrink-0 w-full">
        {/* Heading group — left-aligned per Figma */}
        <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full whitespace-pre-wrap">
            {"The WellsGroup Lifecycle: \nFrom Audit to Operation"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
            Our approach is transparent, disciplined, and focused on outcomes. We
            don&apos;t just build technology; we manage its entire lifecycle.
          </p>
        </div>

        {/* 2×2 phase card grid. No `items-start` — we want CSS Grid's
            default `align-items: stretch` so cards in the same row
            equalize to the tallest one (matches Figma's `self-stretch`
            on card 04, which has shorter body copy than card 03). */}
        <div className="grid grid-cols-2 gap-[48px] relative shrink-0 w-full">
          {phases.map((phase) => (
            <PhaseCard key={phase.number} phase={phase} />
          ))}
        </div>
      </div>
    </div>
  );
}
