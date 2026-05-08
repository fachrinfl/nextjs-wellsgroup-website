"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Strategic Objectives for the Future — interactive accordion
 * (Figma node 605:7631).
 *
 * The Figma source draws three side-by-side dark cards (01 / 02 / 03).
 * Per the brief we wire this up as a single-open accordion using the
 * same pattern as `StandardsOfExecution` / `KeySectors` so behavior is
 * consistent across About pages. Each row's header shows the numeral,
 * the small uppercase pillar label, and the heading; the body holds
 * the description. The toggle uses the shared `<ToggleIcon expanded />`
 * plus/minus glyph (Figma originally spec'd a rotating chevron here,
 * but every collapse/expand surface on the site now reads identically).
 * Panel uses the shared `subservices-enter` keyframes from globals.css.
 *
 * This section sits inside the white panel (`bg-[#fbfbfb]`), but each
 * row is rendered as a dark card to mirror the Figma's `bg-[#333]`.
 */

type Objective = {
  number: string;
  label: string;
  title: string;
  description: string;
};

const objectives: Objective[] = [
  {
    number: "01",
    label: "Scalability First",
    title: "A Portfolio of Operated Platforms",
    description:
      "We aim to expand our management of diverse digital systems, acting as the permanent technical backbone for an increasing number of global enterprises.",
  },
  {
    number: "02",
    label: "Efficiency Core",
    title: "Reusable System Frameworks",
    description:
      "We are investing in the development of proprietary, modular frameworks that enable us to deploy secure, scalable architectures faster and with greater precision.",
  },
  {
    number: "03",
    label: "Autonomous Flow",
    title: "Automation-First Operations",
    description:
      "Our roadmap includes the deep integration of AI and machine learning into business workflows, moving from manual data management to autonomous operational systems.",
  },
];

function ObjectiveRow({
  objective,
  isOpen,
  onToggle,
}: {
  objective: Objective;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `objective-panel-${objective.number}`;
  const buttonId = `objective-trigger-${objective.number}`;

  return (
    <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-3 lg:gap-[16px] px-6 sm:px-8 lg:px-[25px] py-6 lg:py-[33px] rounded-[24px] lg:rounded-[32px] w-full">
      <button
        type="button"
        id={buttonId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex flex-col gap-3 lg:gap-[12px] items-start w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbfb] rounded-[8px]"
      >
        <div className="flex items-center justify-between w-full">
          <p className="font-sans font-bold leading-[40px] lg:leading-[48px] text-[36px] lg:text-[48px] text-[#a0a7b8] whitespace-nowrap">
            {objective.number}
          </p>
          <div className="flex items-center gap-3 lg:gap-[12px]">
            <span className="hidden sm:inline font-display font-extrabold leading-[28px] text-[16px] lg:text-[20px] text-[#a0a7b8] whitespace-nowrap">
              {objective.label}
            </span>
            <ToggleIcon expanded={isOpen} />
          </div>
        </div>

        {/* Mobile: show the small pillar label on its own row since it
            doesn't fit beside the number on narrow screens. */}
        <span className="sm:hidden font-display font-extrabold leading-[24px] text-[14px] text-[#a0a7b8] uppercase tracking-[0.04em]">
          {objective.label}
        </span>

        <p className="font-display font-extrabold leading-[28px] lg:leading-[32px] text-[20px] lg:text-[24px] text-white">
          {objective.title}
        </p>
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="subservices-enter w-full"
        >
          <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#f6f4f1]">
            {objective.description}
          </p>
        </div>
      )}
    </div>
  );
}

export function StrategicObjectives() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-10 lg:gap-[48px] items-start px-6 md:px-12 lg:px-[80px] pt-16 lg:pt-[100px] rounded-tl-[24px] rounded-tr-[24px] lg:rounded-tl-[64px] lg:rounded-tr-[64px] w-full">
      <div className="flex flex-col gap-4 lg:gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[28px] sm:text-[32px] lg:text-[36px] text-[#0f0f0f] w-full">
          Strategic Objectives for the Future
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#333] w-full">
          To achieve our vision, we focus on three core pillars of long-term
          development:
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:gap-[24px] items-stretch w-full">
        {objectives.map((objective, index) => (
          <ObjectiveRow
            key={objective.number}
            objective={objective}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
}
