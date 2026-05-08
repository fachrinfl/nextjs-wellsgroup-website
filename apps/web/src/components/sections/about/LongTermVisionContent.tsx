/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Long-Term Vision content panel — Figma node 605:7630.
 *
 * Single white-island panel containing 4 stacked sub-sections:
 *   1. Strategic Objectives for the Future (3 dark cards in a row)
 *   2. CEO Message (image left + content right)
 *   3. Partnerships Built for Decades (centered copy + 5-logo strip)
 *   4. Ready to Transform (heading-left + description+CTA right)
 *
 * Outer panel: `bg-[#fbfbfb] py-[100px] rounded-[64px] gap-[100px]`
 * (all 4 corners rounded — sits as a discrete light island between
 * the dark PartnerStrip above and dark NewsletterCta below).
 *
 * Replaces the previous 4-separate-component composition with one
 * cohesive component matching Figma's literal structure. The
 * standalone `StrategicObjectives` and `PartnershipsBuiltForDecades`
 * components are no longer rendered — only this combined panel is.
 */

const objectives = [
  {
    number: "01",
    label: "Scalability First",
    title: "A Portfolio of Operated Platforms",
    description:
      "We aim to expand our management of diverse digital systems, acting as the permanent technical backbone for an increasing number of global enterprises. ",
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
    titleNode: (
      <>
        {"Automation-First "}
        <br aria-hidden="true" />
        Operations
      </>
    ),
    description:
      "Our roadmap includes the deep integration of AI and machine learning into business workflows, moving from manual data management to autonomous operational systems. ",
  },
] as const;

const partnerLogos = [
  {
    src: "/images/ltv-broadway.png",
    alt: "Broadway Auto Transport",
    h: 49.832,
  },
  { src: "/images/ltv-nrg.png", alt: "NRG Transportation", h: 38.788 },
  { src: "/images/ltv-safeeds.png", alt: "Safeeds Transportation", h: 23.369 },
  { src: "/images/ltv-transportvibe.png", alt: "TransportVibe", h: 47.693 },
  { src: "/images/ltv-trustline.png", alt: "Trustline Carriers", h: 65.66 },
] as const;

function ObjectiveCard({
  objective,
}: {
  objective: (typeof objectives)[number];
}) {
  return (
    <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[25px] py-[33px] rounded-[32px] self-stretch">
      {/* Header row: number left, small label right */}
      <div className="flex items-center justify-between w-full">
        <div className="h-[48px] relative shrink-0 w-[53.063px]">
          <p className="absolute font-sans font-bold leading-[48px] left-0 text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
            {objective.number}
          </p>
        </div>
        <div className="flex flex-[1_0_0] items-center justify-end min-w-px">
          <p className="font-display font-extrabold leading-[28px] text-[20px] text-[#a0a7b8] whitespace-nowrap">
            {objective.label}
          </p>
        </div>
      </div>
      {/* Title */}
      <div className="flex items-center w-full">
        <p className="flex-[1_0_0] font-display font-extrabold leading-[32px] min-w-px text-[24px] text-white whitespace-pre-wrap">
          {"titleNode" in objective ? objective.titleNode : objective.title}
        </p>
      </div>
      {/* Description */}
      <div className="flex items-center justify-center w-full">
        <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px text-[14px] text-[#f6f4f1]">
          {objective.description}
        </p>
      </div>
    </div>
  );
}

export function LongTermVisionContent() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center py-[100px] rounded-[64px] w-full">
      {/* 1. Strategic Objectives */}
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-start w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
              {"Strategic Objectives for the Future "}
            </h2>
          </div>
          <div className="flex flex-col items-start w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {
                "To achieve our vision, we focus on three core pillars of long-term development: "
              }
            </p>
          </div>
        </div>

        <div className="flex gap-[48px] items-start justify-center w-full">
          {objectives.map((objective) => (
            <ObjectiveCard key={objective.number} objective={objective} />
          ))}
        </div>
      </div>

      {/* 2. CEO Message */}
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* Left — CEO photo */}
        <div className="flex flex-[1_0_0] flex-col gap-[32px] h-[608px] items-start min-w-px relative">
          <div className="h-[608px] overflow-hidden relative rounded-bl-[84px] rounded-tr-[84px] shrink-0 w-full">
            <img
              alt=""
              aria-hidden="true"
              className="absolute inset-0 max-w-none object-cover size-full"
              src="/images/ceo-portrait.png"
            />
          </div>
        </div>

        {/* Right — quote + heading + body + name + title */}
        <div className="flex flex-[1_0_0] flex-col gap-[24px] items-start justify-center min-w-px">
          {/* Quote icon — gradient via CSS mask of the existing quote glyph */}
          <span
            aria-hidden="true"
            className="block size-[64px] shrink-0 bg-gradient-to-r from-[#d735ff] to-[#008adf]"
            style={{
              WebkitMaskImage: `url(${icons.quote})`,
              maskImage: `url(${icons.quote})`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />

          {/* Heading + body */}
          <div className="flex flex-col gap-[24px] items-start max-w-[672px] w-full">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
                {"A Message from Our CEO "}
              </h2>
            </div>
            <div className="flex flex-col items-start w-full">
              <p className="font-sans font-normal text-[16px] text-[#333] w-full">
                <span className="leading-[1.6]">
                  {`Technology should be a stabilizing force for your business, not a source of complexity. `}
                </span>
                <span className="bg-clip-text bg-gradient-to-r from-[#d735ff] leading-[1.6] text-transparent to-[#008adf]">
                  At WellsGroup
                </span>
                <span className="leading-[1.6]">
                  {`, our responsibility doesn't end when the code is written. We stay in the trenches with our partners to ensure the systems we build continue to perform as their operational demands evolve.`}
                </span>
              </p>
            </div>
          </div>

          {/* Name + title */}
          <div className="flex flex-col gap-[4px] items-start w-full">
            <div className="flex flex-col items-start w-full">
              <p className="font-display font-extrabold leading-[32px] text-[24px] text-[#0f0f0f] w-full">
                Javokhir Khasanov
              </p>
            </div>
            <div className="flex flex-col items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#333] w-full">
                Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Partnerships Built for Decades */}
      <div className="flex flex-col gap-[64px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-center w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
              {"Partnerships Built for Decades "}
            </h2>
          </div>
          <div className="flex flex-col gap-[16px] items-center max-w-[940px] text-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {`Our vision is not just about the technology we build, but the partnerships we maintain. We want to be the first choice for founders and executives who view technology as a long-term strategic asset. We believe the future belongs to businesses that move away from fragile, disconnected tools and toward integrated, high-performance systems. `}
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {`WellsGroup exists to build that future—one stable, scalable system at a time. `}
            </p>
          </div>
        </div>

        {/* Logo strip — 5 partner logos at fixed widths, varying heights */}
        <div className="flex gap-[48px] items-center overflow-x-clip overflow-y-auto w-[1280.001px]">
          {partnerLogos.map((logo) => (
            <div
              key={logo.alt}
              className="relative shrink-0 w-[217.6px]"
              style={{ height: `${logo.h}px` }}
            >
              <img
                alt={logo.alt}
                className="absolute inset-0 block max-w-none object-contain size-full"
                src={logo.src}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4. Ready to Transform */}
      <div className="flex flex-col items-start max-w-[1280px] pt-[64px] w-full">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col items-start max-w-[672px]">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
                Ready to Transform Your Operations?
              </h2>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              Partner with WellsGroup to ensure uptime, reliability, and
              long-term technical accountability. We build durable systems that
              become the foundation for decades of growth and innovation.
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
