/**
 * Our Values content panel — Figma node 605:10251.
 *
 * Single white-island panel containing 2 stacked sub-sections:
 *   1. Engineering & Ownership Values (5 cards in an asymmetric 2-row
 *      layout — NOT a uniform 5-column grid)
 *   2. Partner with WellsGroup (heading-left + body+CTA right)
 *
 * Outer panel: `bg-[#fbfbfb] py-[100px] rounded-[64px] gap-[100px]`
 * (all 4 corners rounded — sits as a discrete light island).
 *
 * Card grid layout per Figma:
 *  - Row 1: Card 01 (`flex-[1_0_0]`) + Card 02 (fixed `w-[395px]`)
 *  - Row 2: Card 03 (`flex-[1_0_0]`) + Card 04 (`flex-[1_0_0]`) +
 *           Card 05 (fixed `w-[395px]`)
 *  - Both rows: `flex gap-[48px] items-start justify-center`
 *
 * Each card: `bg-[#333] gap-[12px] px-[25px] py-[33px] rounded-[32px]`
 * with header row containing just the numeral (no icon, no label —
 * unlike the Strategic Objectives cards on the Long-Term Vision page).
 * Number wrapper widths match Figma: `w-[53.063px]` for "01"/"03" and
 * `w-[64px]` for "02"/"04"/"05" (the "1" glyph reserves narrower
 * optical width than other digits).
 *
 * Replaces the previous 2-component composition
 * (`<EngineeringOwnershipValues />` + `<ReadyToTransform />`) with one
 * cohesive panel matching Figma's literal structure.
 */

type Value = {
  number: "01" | "02" | "03" | "04" | "05";
  title: string;
  description: string;
};

const values: Value[] = [
  {
    number: "01",
    title: "Execution Over Theory",
    description:
      "We prioritize what works in a live production environment over abstract concepts. Technology must solve real-world problems and survive real-world pressure. We do not build features for the sake of novelty; we engineer solutions that improve efficiency and provide measurable results for decision-makers. ",
  },
  {
    number: "02",
    title: "Long-Term Thinking ",
    description:
      "Digital systems are foundations, not one-time deliverables. We design durability, ensuring that the architecture we build today can support the business five years from now. This involves choosing maintainable codebases, scalable infrastructure, and avoiding short-term “hacks” that lead to technical debt. ",
  },
  {
    number: "03",
    title: "Ownership & Accountability ",
    description:
      "As a technology builder and operator, we take full responsibility for the systems we deploy. Our work does not end at launch. We remain involved to ensure uptime, security, and performance. When a system is under our management, the responsibility for its technical health rests entirely with us. ",
  },
  {
    number: "04",
    title: "Clarity and Simplicity ",
    description:
      "Complexity is often a sign of poor design. We strive to reduce complexity in our code, our user interfaces, and our communication. By building clear and logical systems, we make technology easier to manage, faster to scale, and more intuitive for the people who use it daily. ",
  },
  {
    number: "05",
    title: "Continuous Improvement ",
    description:
      "A digital system is a living asset. We constantly monitor, refine, and optimize the platforms we operate. Through data-driven insights and regular technical audits, we ensure that our technology evolves alongside the industries we support, maintaining its competitive edge.",
  },
];

function ValueCard({
  value,
  fixedWidth,
}: {
  value: Value;
  /**
   * When `true` the card is a fixed `w-[395px]` (Figma's narrower
   * column treatment for cards 02 and 05). Otherwise the card grows
   * via `flex-[1_0_0]` to fill the remaining row width.
   */
  fixedWidth?: boolean;
}) {
  // Number wrapper width: "01"/"03" use the narrower 53.063px because
  // the "1" glyph has a tighter right side-bearing; the rest use 64px.
  const numberWidth =
    value.number === "01" || value.number === "03" ? "53.063px" : "64px";

  const sizingClass = fixedWidth
    ? "shrink-0 w-[395px]"
    : "flex-[1_0_0] min-w-px";

  return (
    <div
      className={`bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[12px] items-start px-[25px] py-[33px] relative rounded-[32px] self-stretch ${sizingClass}`}
    >
      {/* Header row — just the number (no icon, no right-side label) */}
      <div className="flex items-center w-full">
        <div
          className="h-[48px] relative shrink-0"
          style={{ width: numberWidth }}
        >
          <p className="absolute font-sans font-bold leading-[48px] left-0 text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
            {value.number}
          </p>
        </div>
      </div>

      {/* Title */}
      <div className="flex items-center w-full">
        <p className="flex-[1_0_0] font-display font-extrabold leading-[32px] min-w-px text-[24px] text-white">
          {value.title}
        </p>
      </div>

      {/* Description — secondary white #f6f4f1 */}
      <div className="flex items-center justify-center w-full">
        <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px text-[14px] text-[#f6f4f1]">
          {value.description}
        </p>
      </div>
    </div>
  );
}

export function OurValuesContent() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center py-[100px] rounded-[64px] w-full">
      {/* 1. Engineering & Ownership Values */}
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] w-full">
        {/* Heading + sub copy */}
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-start w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
              {"Engineering & Ownership Values"}
            </h2>
          </div>
          <div className="flex flex-col items-start w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              Guiding standards that ensure durability, accountability, and
              continuous improvement in every system we deliver.
            </p>
          </div>
        </div>

        {/* Row 1: Card 01 (flex-1) + Card 02 (w-[395px]) */}
        <div className="flex gap-[48px] items-start justify-center w-full">
          <ValueCard value={values[0]} />
          <ValueCard value={values[1]} fixedWidth />
        </div>

        {/* Row 2: Card 03 (flex-1) + Card 04 (flex-1) + Card 05 (w-[395px]) */}
        <div className="flex gap-[48px] items-start justify-center w-full">
          <ValueCard value={values[2]} />
          <ValueCard value={values[3]} />
          <ValueCard value={values[4]} fixedWidth />
        </div>
      </div>

      {/* 2. Partner with WellsGroup CTA band */}
      <div className="flex flex-col items-start max-w-[1280px] w-full">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col items-start max-w-[672px]">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
                Partner with WellsGroup
              </h2>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {`At WellsGroup, partnership means more than delivering technology — it means aligning with principles that ensure durability, accountability, and measurable impact. By working with us, you gain a team that treats your systems as living assets, engineered for long-term growth, clarity, and continuous improvement. We don't just launch solutions; we remain committed to their performance, security, and evolution, so your business can thrive with confidence.`}
            </p>
            <button
              type="button"
              className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Get My Free Proposal
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
