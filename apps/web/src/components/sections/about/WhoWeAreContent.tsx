/**
 * Who We Are content panel — Figma node 609:14562 ("Section - Systems
 * We Command").
 *
 * Single white-island panel containing 2 stacked sub-sections:
 *  1. Built on Operational Experience — looping motion-graphic video on
 *     the left + heading and 2 body paragraphs on the right.
 *  2. Our Role in Your Business — heading-left + body+CTA right.
 *
 * Outer panel: `bg-[#fbfbfb] py-[100px] rounded-[64px] gap-[100px]`
 * (all 4 corners rounded — discrete light island).
 *
 * Built on Operational Experience left video:
 *  - `h-[400px] w-full` with asymmetric corners
 *    `rounded-bl-[48px] rounded-tr-[48px]` (top-right + bottom-left
 *    only; the other two corners stay sharp). Source mp4 from `/temp`.
 *
 * Our Role in Your Business CTA: SOLID BLACK pill (no gradient)
 * `bg-[#0f0f0f] rounded-[100px]` per Figma.
 *
 * Replaces the previous 2-component composition
 * (`<BuiltOnOperationalExperience />` + `<ReadyToTransform />`) with
 * one cohesive panel.
 */
export function WhoWeAreContent() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center py-[100px] rounded-[64px] w-full">
      {/* 1. Built on Operational Experience — image (video) left + content right */}
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* Left — looping motion-graphic video */}
        <div className="flex flex-1 flex-col gap-[32px] h-[400px] items-start min-w-0 relative">
          <div className="h-[400px] overflow-hidden relative rounded-bl-[48px] rounded-tr-[48px] shrink-0 w-full">
            <video
              className="absolute inset-0 size-full object-cover pointer-events-none"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/videos/who-we-are-bg.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Right — heading + 2-paragraph body */}
        <div className="flex flex-1 flex-col gap-[32px] items-start justify-center min-w-px relative">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
                {"Built on Operational Experience "}
              </h2>
            </div>
            <div className="flex flex-col gap-[16px] items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                {`WellsGroup was shaped by years of observing how disconnected systems and manual workflows hinder progress. We saw businesses struggle with technology that looked good in development but failed during daily operations. We were created to solve this specific problem. `}
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                {`We approach every engagement by first understanding the operational context. By focusing on how a business actually functions, we engineer technology that improves efficiency and provides clear, actionable data. `}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Our Role in Your Business — heading-left + body+CTA right */}
      <div className="flex flex-col items-start max-w-[1280px] w-full">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col items-start max-w-[672px]">
            <div className="flex flex-col items-start w-full">
              <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
                {"Our Role in Your Business "}
              </h2>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <div className="flex flex-col gap-[16px] items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                {`We serve as the technical backbone for organizations that treat technology as a strategic asset. Our team collaborates across engineering, automation, and operations to deliver cohesive digital ecosystems. We provide the expertise and structural discipline to manage complex technical environments, enabling founders and executives to focus on their core mission. `}
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                {`At WellsGroup, we believe that the most successful businesses are built on strong technical foundations. We are here to build those foundations—one reliable system at a time. `}
              </p>
            </div>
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
