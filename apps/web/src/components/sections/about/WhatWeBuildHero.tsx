/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { ContactFormCard } from "@/components/ui/ContactFormCard";

/** About → What We Build hero (Figma node 610:13553). Desktop-only. */

export function WhatWeBuildHero() {
  return (
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* LEFT — heading + body + CTAs */}
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start w-full">
              <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
                <span className="block">What We Build</span>
                <span className="block">at WellsGroup</span>
              </h1>
            </div>
            <div className="flex flex-col items-start w-full">
              <div className="flex flex-col font-sans font-normal text-[16px] text-[#a0a7b8] w-full whitespace-pre-wrap">
                <p className="leading-[1.6] mb-0">
                  {`WellsGroup engineers integrated digital ecosystems. Since 2022, our focus has remained on building technology that supports complete business operations rather than isolated features. We design platforms that manage data, automate labor-intensive tasks, and provide a stable interface for both customers and internal teams. `}
                </p>
                <p className="leading-[1.6]">
                  {`The systems we build are characterized by their connectivity. We ensure that every piece of software we deploy can communicate with the broader technical infrastructure, creating a unified flow of information across the organization.`}
                </p>
              </div>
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

        {/* RIGHT — frosted contact form card */}
        <ContactFormCard />
      </div>
    </div>
  );
}
