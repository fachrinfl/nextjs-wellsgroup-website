/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

export function NewsletterCta() {
  return (
    <>
      <div className="bg-[#0f0f0f] content-stretch flex flex-col gap-8 lg:gap-[80px] items-center px-6 md:px-12 lg:px-[80px] py-8 lg:py-[48px] relative shrink-0 w-full">
        <div className="border border-[rgba(0,0,0,0)] border-solid content-stretch flex flex-col gap-4 lg:gap-[16px] items-start overflow-clip px-5 py-8 sm:px-6 sm:py-10 lg:px-[49px] lg:py-[65px] relative rounded-[28px] lg:rounded-[48px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[48px]">
            <div className="absolute inset-0 overflow-hidden rounded-[48px]">
              <img alt="" className="absolute h-[252.27%] left-[33.59%] max-w-none top-[-56.45%] w-[90.16%]" src={figmaAssets.imgFin} />
            </div>
            <div className="absolute bg-[rgba(29,15,8,0.3)] inset-0 rounded-[48px]" />
          </div>
          <div className="-translate-x-1/2 absolute bg-[rgba(122,92,255,0.3)] blur-[66px] h-[743px] left-[calc(50%+978px)] top-[-579px] w-[1106px]" />
          <div className="-translate-x-1/2 absolute bg-gradient-to-r blur-[66px] from-[#d735ff] h-[743px] left-[calc(50%-502px)] to-[#008adf] top-[-79px] w-[1106px]" />
          <div className="-translate-x-1/2 absolute blur-[66px] h-[743px] left-[calc(50%-502px)] top-[-79px] w-[1106px]" />
          <div className="relative shrink-0 w-full">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center justify-start relative size-full">
              <p className="font-display font-extrabold leading-[1.2] relative text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-white text-left w-full lg:w-auto lg:whitespace-nowrap">
                Stay Ahead with WellsGroup Insights
              </p>
            </div>
          </div>
          <div className="relative shrink-0 w-full max-w-[640px] lg:w-[640px]">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
              <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px not-italic relative text-[16px] lg:text-[18px] text-[color:#f6f4f1]">
                Get exclusive updates on technology operations, AI visibility strategies, and digital growth frameworks delivered straight to your inbox.
              </p>
            </div>
          </div>
          <div className="relative shrink-0 w-full lg:w-[1182px]">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
              <div className="content-stretch flex flex-col lg:flex-row gap-3 lg:gap-[32px] lg:h-[66px] items-stretch relative shrink-0 w-full">
                <div className="bg-[#f6f4f1] content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip pb-[14px] pl-[24px] pr-[16px] pt-[13px] relative rounded-[16px] lg:h-full">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative">
                    <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] w-full">
                      <p className="leading-[1.6]">Your Name</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#f6f4f1] content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip pb-[14px] pl-[24px] pr-[16px] pt-[13px] relative rounded-[16px] lg:h-full">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative">
                    <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] w-full">
                      <p className="leading-[1.6]">Your Phone</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#f6f4f1] content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip pb-[14px] pl-[24px] pt-[13px] relative rounded-[16px] lg:h-full">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative">
                    <div className="flex flex-col font-sans font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] w-full">
                      <p className="leading-[1.6]">Your Email</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-r content-stretch flex flex-col justify-center from-[#c635ff] items-center px-[32px] py-[18px] lg:py-[20px] relative rounded-[100px] shrink-0 to-[#0095df] w-full lg:w-auto">
                  <div className="flex flex-col font-sans font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                    <p className="leading-[1.6] text-center">Subscribe</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
