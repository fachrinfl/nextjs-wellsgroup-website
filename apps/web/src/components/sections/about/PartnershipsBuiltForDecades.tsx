/**
 * Centered closing band on the About → Long-Term Vision page
 * (Figma node 605:9291). Sits inside the same `bg-[#fbfbfb]` panel
 * that holds the Strategic Objectives accordion and the CEO message.
 */
export function PartnershipsBuiltForDecades() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center px-6 md:px-12 lg:px-[80px] py-10 lg:py-[64px] w-full">
      <div className="flex flex-col gap-6 lg:gap-[24px] items-center text-center max-w-[940px] w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[28px] sm:text-[32px] lg:text-[36px] text-[#0f0f0f]">
          Partnerships Built for Decades
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#333]">
          Our vision is not just about the technology we build, but the
          partnerships we maintain. We want to be the first choice for founders
          and executives who view technology as a long-term strategic asset.
          We believe the future belongs to businesses that move away from
          fragile, disconnected tools and toward integrated, high-performance
          systems.
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#333]">
          WellsGroup exists to build that future—one stable, scalable system at
          a time.
        </p>
      </div>
    </div>
  );
}
