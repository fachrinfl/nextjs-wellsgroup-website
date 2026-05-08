/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { ContactFormCard } from "@/components/ui/ContactFormCard";

/**
 * About → Who We Are hero. Same shell as the other About heroes
 * (left column heading + body + 2 CTAs, right column frosted contact
 * card), no eyebrow pill on this page. Page-specific copy only.
 */

export function WhoWeAreHero() {
  return (
    <div className="flex flex-col items-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
              <span className="block">We Are A Systems-First</span>
              <span className="block">Technology Company</span>
            </h1>

            <div className="w-full flex flex-col gap-[12px]">
              <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#a0a7b8]">
                WellsGroup is a technology company built to design, engineer,
                and operate the digital systems that run modern businesses.
                Since our foundation, we emerged from a practical need to bridge
                the gap between software development and real-world operational
                execution. We do not position ourselves as a traditional IT
                agency; we are long-term technology partners who take
                responsibility for the stability and scalability of the systems
                we build.
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[14px] lg:text-[16px] text-[#a0a7b8]">
                Our identity is defined by a commitment to systems of thinking.
                We recognize that sustainable growth requires more than isolated
                tools&mdash;it requires a unified technical foundation that
                supports people, processes, and data.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-[16px] items-start pt-[16px] w-full">
            <button
              type="button"
              className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[20px] py-[14px] sm:px-[32px] sm:py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[14px] sm:text-[16px] text-center text-white whitespace-nowrap">
                Book a System Consultation
              </span>
            </button>
            <button
              type="button"
              className="flex gap-[8px] items-center justify-center px-[20px] py-[14px] sm:px-[32px] sm:py-[20px] rounded-[8px] cursor-pointer transition-opacity hover:opacity-80 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[14px] sm:text-[16px] text-center text-white whitespace-nowrap">
                Explore Our Services
              </span>
              <div className="relative shrink-0 size-[16px]">
                <img
                  alt=""
                  aria-hidden="true"
                  className="absolute block inset-0 max-w-none size-full"
                  src={figmaAssets.imgIcon}
                />
              </div>
            </button>
          </div>
        </div>

        <ContactFormCard />
      </div>
    </div>
  );
}
