/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { ContactFormCard } from "@/components/ui/ContactFormCard";

/** About → Industries We Support hero. Desktop-only. */

export function IndustriesHero() {
  return (
    <div className="flex flex-col items-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
              <span className="block">Specialized Solutions for</span>
              <span className="block">High-Growth Industries</span>
            </h1>

            <div className="w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
                WellsGroup provides engineered systems for industries where
                technology is the primary driver of operational success. Since
                2022, we have focused on sectors that require high levels of
                reliability, secure data handling, and complex workflow
                automation. We do not offer generic digital services; we build
                industry-specific infrastructure designed for real-world
                execution.
              </p>
            </div>
          </div>

          <div className="flex gap-[16px] items-start pt-[16px] w-full">
            <button
              type="button"
              className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Book a System Consultation
              </span>
            </button>
            <button
              type="button"
              className="flex gap-[8px] items-center justify-center px-[32px] py-[20px] rounded-[8px] cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Explore Our Services
              </span>
              <div className="relative shrink-0 size-[16px]">
                <img alt="" aria-hidden="true" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgIcon} />
              </div>
            </button>
          </div>
        </div>

        <ContactFormCard />
      </div>
    </div>
  );
}
