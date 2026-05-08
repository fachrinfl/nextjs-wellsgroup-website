/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

/**
 * About → How We Operate "WellsGroup Lifecycle" 3-card section
 * (Figma node 584:14299, just the lifecycle portion — the
 * "Ready to Transform" CTA below it lives in a sibling
 * <ReadyToTransform /> on the page).
 *
 * Pixel-perfect against the Figma export:
 *  - Outer panel: `bg-[#fbfbfb] py-[100px]` with rounded top corners
 *    so it visually merges with the sibling ReadyToTransform band
 *  - Inner: `gap-[48px] max-w-[1280px]`
 *  - Heading container: `gap-[24px] items-center w-full`; H2 uses
 *    `whitespace-pre-wrap` + explicit `<br>` per Figma
 *  - Card row: `flex gap-[48px] items-start justify-center` with
 *    `flex-[1_0_0] self-stretch` per card so all three are equal
 *    width and equal height
 *  - Each card: `bg-[#333] gap-[12px] px-[25px] py-[33px] rounded-[32px]`
 *  - Card header row: 24×24 icon wrapper on the left, fixed-width
 *    number wrapper on the right (`w-[53.063px]` for "01",
 *    `w-[64px]` for "02"/"03"; "01" is narrower because the digit's
 *    `1` glyph reserves less optical width)
 *  - Icons sit inside a 24×24 box with per-icon absolute insets so
 *    each SVG fills the box edge-to-edge regardless of its own
 *    aspect (Icon.svg 27×27 → uniform `-5.56%` overflow;
 *    browser-code-2 26×24 → vertical trim then horizontal expand;
 *    monitor-loop 25×24 → asymmetric `10%_8.76%_4.65%_-0.91%`)
 *  - Card paragraph color is `--secondary-white #f6f4f1`, not the
 *    tertiary gray the rest of the dark sections use
 */

type Phase = {
  number: "01" | "02" | "03";
  title: string;
  description: string;
  iconSrc: string;
  /**
   * Some icons need nested insets to compensate for non-square
   * viewBoxes. When `kind: "nested"`, the SVG sits inside two
   * absolutely-positioned wrappers; otherwise just one.
   */
  iconInset:
    | { kind: "uniform"; outer: string }
    | { kind: "nested"; outer: string; inner: string };
};

const phases: Phase[] = [
  {
    number: "01",
    title: "Contextual Analysis & Architecture",
    description:
      "We begin by studying your operational data flows and manual bottlenecks. Before a single line of code is written, we design a modular, secure system architecture ready for future scale. ",
    iconSrc: figmaAssets.imgIcon1, // Icon.svg
    iconInset: { kind: "uniform", outer: "-5.56%" },
  },
  {
    number: "02",
    title: "Disciplined Engineering",
    description:
      "We build in structured phases. Using clean code standards and rigorous testing, we ensure that the software performs reliably under production pressure. Our focus is on technical integrity, not just visual completion. ",
    iconSrc: figmaAssets.imgIcon2, // streamline-sharp-color_browser-code-2.svg
    iconInset: {
      kind: "nested",
      outer: "4.17% 0 5.83% 0",
      inner: "-3.47% -3.13%",
    },
  },
  {
    number: "03",
    title: "Ongoing Technical Operations",
    description:
      "After launch, we act as the operator. We monitor system health, manage security updates, and optimize performance. We remain accountable for the system’s performance as your business grows. ",
    iconSrc: figmaAssets.imgIcon3, // pepicons-pop_monitor-loop.svg
    iconInset: { kind: "uniform", outer: "10% 8.76% 4.65% -0.91%" },
  },
];

function PhaseIcon({ phase }: { phase: Phase }) {
  return (
    <div className="relative shrink-0 size-[24px]">
      {phase.iconInset.kind === "uniform" ? (
        <div className="absolute" style={{ inset: phase.iconInset.outer }}>
          <img
            alt=""
            aria-hidden="true"
            className="block max-w-none size-full"
            src={phase.iconSrc}
          />
        </div>
      ) : (
        <div className="absolute" style={{ inset: phase.iconInset.outer }}>
          <div className="absolute" style={{ inset: phase.iconInset.inner }}>
            <img
              alt=""
              aria-hidden="true"
              className="block max-w-none size-full"
              src={phase.iconSrc}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function PhaseCard({ phase }: { phase: Phase }) {
  // The number wrapper width is the optical width of the two-digit
  // glyph at 48px Inter Bold: "01" reserves less space than "02"/"03"
  // because the 1 has a narrower right side-bearing.
  const numberWidth = phase.number === "01" ? "53.063px" : "64px";

  return (
    <div className="bg-[#333] border border-[rgba(0,0,0,0)] border-solid drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[25px] py-[33px] rounded-[32px] self-stretch">
      {/* Header row: icon left, number right */}
      <div className="flex items-center justify-between relative shrink-0 w-full">
        <PhaseIcon phase={phase} />
        <div
          className="h-[48px] relative shrink-0"
          style={{ width: numberWidth }}
        >
          <p className="absolute font-sans font-bold leading-[48px] left-0 text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
            {phase.number}
          </p>
        </div>
      </div>

      {/* Heading 5 */}
      <p className="font-display font-extrabold leading-[32px] text-[24px] text-white w-full">
        {phase.title}
      </p>

      {/* Paragraph — note: --secondary-white #f6f4f1, not tertiary gray */}
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#f6f4f1] w-full">
        {phase.description}
      </p>
    </div>
  );
}

export function WellsGroupLifecycle() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center py-[100px] rounded-tl-[64px] rounded-tr-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] w-full">
        {/* Heading + sub copy */}
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-start w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full whitespace-pre-wrap">
              {"The WellsGroup Lifecycle: "}
              <br aria-hidden="true" />
              {"From Audit to Operation "}
            </h2>
          </div>
          <div className="flex flex-col items-start w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {
                "Our engagement model is divided into three distinct phases designed to ensure long-term stability: "
              }
            </p>
          </div>
        </div>

        {/* 3-card row */}
        <div className="flex gap-[48px] items-start justify-center w-full">
          {phases.map((phase) => (
            <PhaseCard key={phase.number} phase={phase} />
          ))}
        </div>
      </div>
    </div>
  );
}
