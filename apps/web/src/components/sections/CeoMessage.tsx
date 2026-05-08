/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { icons } from "@/lib/icons";

export function CeoMessage() {
  return (
    <>
        <div className="content-stretch flex flex-col items-center px-6 md:px-12 lg:px-[80px] py-16 lg:py-[100px] relative shrink-0 w-full">
          <div className="content-stretch flex flex-col lg:flex-row gap-10 lg:gap-[64px] items-center relative shrink-0 w-full">
            <div className="content-stretch flex flex-1 lg:flex-[1_0_0] flex-col gap-[32px] items-start min-w-0 relative w-full">
              <div className="h-[260px] sm:h-[360px] lg:h-[608px] relative rounded-bl-[48px] rounded-tr-[48px] lg:rounded-bl-[84px] lg:rounded-tr-[84px] shrink-0 w-full">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-bl-[84px] rounded-tr-[84px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-bl-[84px] rounded-tr-[84px] size-full" src={figmaAssets.imgVitalyGarievJPLvaZ06Uy0Unsplash1} />
                  <img alt="" className="absolute max-w-none object-cover rounded-bl-[84px] rounded-tr-[84px] size-full" src={figmaAssets.imgVitalyGarievJPLvaZ06Uy0Unsplash2} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-1 lg:flex-[1_0_0] flex-col gap-4 lg:gap-[24px] items-start justify-center min-w-0 relative w-full">
              <div className="relative shrink-0 size-[48px] lg:size-[64px]">
                <img alt="Quote" src={icons.quote} width={64} height={64} className="size-full" />
              </div>
              <div className="content-stretch flex flex-col gap-3 lg:gap-[24px] items-start max-w-full lg:w-[672px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="flex flex-col font-display font-extrabold justify-center leading-[0] relative shrink-0 text-[28px] sm:text-[32px] lg:text-[36px] text-white w-full">
                    <p className="leading-[1.2]">{`A Message from Our CEO `}</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[0px] text-[color:#a0a7b8] w-full">
                    <p className="text-[14px] lg:text-[16px]">
                      <span className="leading-[1.6]">{`Technology should be a stabilizing force for your business, not a source of complexity. `}</span>
                      <span className="bg-clip-text bg-gradient-to-r from-[#d735ff] leading-[1.6] text-[transparent] to-[#008adf]">At WellsGroup</span>
                      <span className="leading-[1.6]">{`, our responsibility doesn't end when the code is written. We stay in the trenches with our partners to ensure the systems we build continue to perform as their operational demands evolve.`}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="flex flex-col font-display font-extrabold justify-center leading-[0] relative shrink-0 text-[20px] lg:text-[24px] text-white w-full">
                    <p className="leading-[28px] lg:leading-[32px]">Javokhir Khasanov</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[color:#a0a7b8] w-full">
                    <p className="leading-[1.6]">Chief Executive Officer, WELLSGROUP</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
