"use client";
import { useState } from "react";
import { ToggleIcon } from "@/components/ui/ToggleIcon";

/**
 * Engineering & Ownership Values — interactive accordion
 * (Figma node 605:13371). Five numbered dark cards, no icons.
 *
 * Wired as a single-open accordion using the same pattern as
 * `StandardsOfExecution`, `KeySectors`, and `StrategicObjectives` so
 * behavior stays consistent across About pages. The toggle uses the
 * shared `<ToggleIcon expanded />` plus/minus glyph (Figma originally
 * spec'd a rotating chevron here, but every collapse/expand surface
 * on the site now reads identically). Panel uses the shared
 * `subservices-enter` keyframes from globals.css. The section sits
 * inside the white outer panel (`bg-[#fbfbfb]`); each row renders as
 * a dark `bg-[#333]` card to mirror the Figma styling.
 */

type Value = {
  number: string;
  title: string;
  description: string;
};

const values: Value[] = [
  {
    number: "01",
    title: "Execution Over Theory",
    description:
      "We prioritize what works in a live production environment over abstract concepts. Technology must solve real-world problems and survive real-world pressure. We do not build features for the sake of novelty; we engineer solutions that improve efficiency and provide measurable results for decision-makers.",
  },
  {
    number: "02",
    title: "Long-Term Thinking",
    description:
      "Digital systems are foundations, not one-time deliverables. We design durability, ensuring that the architecture we build today can support the business five years from now. This involves choosing maintainable codebases, scalable infrastructure, and avoiding short-term “hacks” that lead to technical debt.",
  },
  {
    number: "03",
    title: "Ownership & Accountability",
    description:
      "As a technology builder and operator, we take full responsibility for the systems we deploy. Our work does not end at launch. We remain involved to ensure uptime, security, and performance. When a system is under our management, the responsibility for its technical health rests entirely with us.",
  },
  {
    number: "04",
    title: "Clarity and Simplicity",
    description:
      "Complexity is often a sign of poor design. We strive to reduce complexity in our code, our user interfaces, and our communication. By building clear and logical systems, we make technology easier to manage, faster to scale, and more intuitive for the people who use it daily.",
  },
  {
    number: "05",
    title: "Continuous Improvement",
    description:
      "A digital system is a living asset. We constantly monitor, refine, and optimize the platforms we operate. Through data-driven insights and regular technical audits, we ensure that our technology evolves alongside the industries we support, maintaining its competitive edge.",
  },
];

function ValueRow({
  value,
  isOpen,
  onToggle,
}: {
  value: Value;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `value-panel-${value.number}`;
  const buttonId = `value-trigger-${value.number}`;

  return (
    <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-3 lg:gap-[12px] px-6 sm:px-8 lg:px-[25px] py-6 lg:py-[33px] rounded-[24px] lg:rounded-[32px] w-full">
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
            {value.number}
          </p>
          <ToggleIcon expanded={isOpen} />
        </div>

        <p className="font-display font-extrabold leading-[28px] lg:leading-[32px] text-[20px] lg:text-[24px] text-white">
          {value.title}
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
            {value.description}
          </p>
        </div>
      )}
    </div>
  );
}

export function EngineeringOwnershipValues() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-10 lg:gap-[48px] items-start px-6 md:px-12 lg:px-[80px] pt-16 lg:pt-[100px] rounded-tl-[24px] rounded-tr-[24px] lg:rounded-tl-[64px] lg:rounded-tr-[64px] w-full">
      <div className="flex flex-col gap-4 lg:gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[28px] sm:text-[32px] lg:text-[36px] text-[#0f0f0f] w-full">
          Engineering &amp; Ownership Values
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#333] w-full">
          Guiding standards that ensure durability, accountability, and
          continuous improvement in every system we deliver.
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:gap-[24px] items-stretch w-full">
        {values.map((value, index) => (
          <ValueRow
            key={value.number}
            value={value}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
}
