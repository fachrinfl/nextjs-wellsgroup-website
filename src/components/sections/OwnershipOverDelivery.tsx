/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

export function OwnershipOverDelivery() {
  return (
    <>
      <div className="bg-[#fbfbfb] flex flex-col items-center px-6 md:px-12 lg:px-[80px] pb-16 lg:pb-[100px] relative rounded-bl-[64px] rounded-br-[64px] shrink-0 w-full -mt-px">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-10 lg:gap-[48px] items-center max-w-[1536px] relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-4 lg:gap-[24px] items-center max-w-full lg:w-[840px] relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="flex flex-col font-display font-extrabold justify-center leading-[0] relative shrink-0 text-[28px] sm:text-[32px] lg:text-[36px] text-[color:#0f0f0f] text-center w-full whitespace-pre-wrap">
                  <p className="leading-[1.2] mb-0">{`Ownership Over Delivery - `}</p>
                  <p className="leading-[1.2]">{`Why We Are Not An Agency `}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] lg:text-[16px] text-center w-full">
                  <p>
                    <span className="leading-[1.6]">{`Most digital providers focus on "`}</span>
                    <span className="leading-[1.6] text-[#333]">campaigns</span>
                    <span className="leading-[1.6]">{`" and "`}</span>
                    <span className="leading-[1.6] text-[#333]">projects</span>
                    <span className="leading-[1.6]">{`" that look good on paper but fail under the pressure of real-world operations. We engineer for System Sovereignty.`}</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col lg:flex-row gap-8 lg:gap-[48px] items-stretch relative shrink-0 w-full">
              <div className="bg-[#a0a7b8] border border-[rgba(0,0,0,0)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-1 lg:flex-[1_0_0] flex-col gap-[12px] items-start min-w-0 px-6 sm:px-8 lg:px-[49px] py-6 lg:py-[33px] relative rounded-[24px] lg:rounded-[32px] w-full">
                <div className="relative shrink-0">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="font-display font-extrabold leading-[28px] lg:leading-[32px] relative shrink-0 text-[20px] lg:text-[24px] text-white">{`The Traditional Agency Model `}</p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-4 lg:gap-[24px] items-start relative size-full">
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[14px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon5}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Project-Based: They deliver a website or app and move to the next client. `}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[14px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon5}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Fragmented Tools: A collection of "zaps" and plugins that create technical debt. `}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[14px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon5}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Short-Term Results: Focuses on clicks and impressions that fade over time. `}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[14px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon5}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6] whitespace-pre-wrap">
                          {`Reactive Support: You call them when something breaks; `}
                          <br aria-hidden="true" />
                          they bill by the hour.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#333] border border-[rgba(0,0,0,0)] border-solid content-stretch flex flex-1 lg:flex-[1_0_0] flex-col gap-[12px] items-start min-w-0 overflow-clip px-6 sm:px-8 lg:px-[49px] py-6 lg:py-[33px] relative rounded-[24px] lg:rounded-[32px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] w-full">
                <div className="relative shrink-0">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
                    <p className="font-display font-extrabold leading-[28px] lg:leading-[32px] relative shrink-0 text-[20px] lg:text-[24px] text-white">{`The WellsGroup Operator Model `}</p>
                  </div>
                </div>
                <div className="absolute bg-gradient-to-r from-[#d735ff] right-[-1px] rounded-bl-[12px] to-[#008adf] top-[-1px]">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[8px] relative size-full">
                    <div className="flex flex-col font-sans font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase w-[69.45px]">
                      <p className="leading-[16px]">Superior</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-4 lg:gap-[24px] items-start relative size-full">
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[20px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon6}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Ownership-Based: We build the system and remain accountable for its performance. `}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[20px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon7}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Unified Architecture: A custom-engineered ecosystem where every tool "talks" to the next. `}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[20px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon7}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Long-Term Stability: Focuses on uptime, data integrity, and scalable infrastructure. `}</p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="relative shrink-0 size-[20px]">
                        <img
                          alt=""
                          className="absolute block inset-0 max-w-none size-full"
                          src={figmaAssets.imgIcon7}
                        />
                      </div>
                      <div className="flex flex-[1_0_0] flex-col font-sans font-normal justify-center leading-[0] min-w-px not-italic relative text-[#f8fafc] text-[16px]">
                        <p className="leading-[1.6]">{`Proactive Operation: We monitor the system 24/7 to resolve issues before they impact you. `}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#0f0f0f] content-stretch flex flex-col items-center justify-center px-[24px] py-[16px] sm:px-[32px] sm:py-[20px] relative rounded-[100px] shrink-0 w-full sm:w-auto">
              <div className="flex flex-col font-sans font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] sm:text-[16px] text-center text-white">
                <p className="leading-[1.6]">Get My Free Proposal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
