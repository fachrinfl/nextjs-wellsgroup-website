/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

/**
 * Built on Operational Experience — image-left + copy-right band
 * (Figma node 609:14562 first sub-block). Lives inside the white
 * rounded panel that also wraps the closing "Our Role in Your Business"
 * band, so this section's outer spacing leaves room for the next
 * sibling without a visible gap.
 */
export function BuiltOnOperationalExperience() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center px-6 md:px-12 lg:px-[80px] pt-16 lg:pt-[100px] rounded-tl-[24px] rounded-tr-[24px] lg:rounded-tl-[64px] lg:rounded-tr-[64px] w-full">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-[64px] items-stretch w-full max-w-[1280px]">
        <div className="relative w-full lg:w-1/2 lg:min-w-0 h-[280px] sm:h-[360px] lg:h-[400px] rounded-bl-[32px] rounded-tr-[32px] lg:rounded-bl-[48px] lg:rounded-tr-[48px] overflow-hidden">
          <img
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
            src={figmaAssets.imgVitalyGarievJPLvaZ06Uy0Unsplash2}
          />
        </div>

        <div className="flex flex-col gap-6 lg:gap-[24px] items-start justify-center w-full lg:w-1/2">
          <h2 className="font-display font-extrabold leading-[1.2] text-[28px] sm:text-[32px] lg:text-[36px] text-[#0f0f0f] w-full">
            Built on Operational Experience
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#333]">
            WellsGroup was shaped by years of observing how disconnected
            systems and manual workflows hinder progress. We saw businesses
            struggle with technology that looked good in development but
            failed during daily operations. We were created to solve this
            specific problem.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#333]">
            We approach every engagement by first understanding the
            operational context. By focusing on how a business actually
            functions, we engineer technology that improves efficiency and
            provides clear, actionable data.
          </p>
        </div>
      </div>
    </div>
  );
}
