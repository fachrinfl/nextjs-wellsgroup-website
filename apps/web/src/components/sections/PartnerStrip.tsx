/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";
import { icons } from "@/lib/icons";

/**
 * PartnerStrip — Figma node 584:13480 ("Metrics Section").
 *
 * Pixel-perfect against the desktop export:
 *  - Outer: `bg-[#0f0f0f] py-[64px]`, content centered via `items-center`
 *    on the outer + `max-w-[1280px]` on the inner (no horizontal padding,
 *    matches the rest of the desktop layout)
 *  - Top row is a single horizontal row (not column-then-row): heading
 *    column (`max-w-[672px]`) on the left, 61% stat card (`w-[323px]`)
 *    on the right, `justify-between` between them
 *  - Heading wrapper is fixed `h-[40px]`, text fixed `w-[650px]`
 *  - Body wrapper is fixed `h-[48px]`, text fixed `w-[650.2px]`
 *  - Stat card: `gap-[12px] p-[33px] rounded-[32px] w-[323px]`
 *  - Logo strip: `w-[1280.001px] overflow-x-clip overflow-y-auto` — Figma
 *    clips logos beyond 1280 (no marquee, no fade mask)
 */

export function PartnerStrip() {
  return (
    <div className="bg-[#0f0f0f] content-stretch flex flex-col items-center overflow-clip py-[64px] relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[1280px] relative shrink-0 w-full">
        {/* Top row: heading + 61% stat card */}
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-[24px] items-start max-w-[672px] relative shrink-0">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-display font-extrabold h-[40px] justify-center leading-[0] relative shrink-0 text-[36px] text-white w-[650px]">
                <p className="leading-[1.2]">A Partner, Not a Vendor</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-sans font-normal h-[48px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[color:#a0a7b8] w-[650.2px]">
                <p className="leading-[1.6] mb-0">Integrating deeply into the tech stacks of world-class</p>
                <p className="leading-[1.6]">organizations to ensure sustained operational dominance.</p>
              </div>
            </div>
          </div>
          <div className="backdrop-blur-[2px] bg-[#333] border border-[rgba(0,0,0,0)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex gap-[12px] items-center p-[33px] relative rounded-[32px] shrink-0 w-[323px]">
            <div className="relative shrink-0">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="flex flex-col font-display font-extrabold justify-center leading-[0] relative shrink-0 text-[44px] text-white w-full">
                  <p className="leading-[44px]">61%</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
                <div className="flex flex-col font-display font-extrabold justify-center leading-[0] relative shrink-0 text-[20px] text-[color:#a0a7b8] w-full whitespace-pre-wrap">
                  <p className="leading-[28px] mb-0">{`Average Annual `}</p>
                  <p className="leading-[28px]">Growth Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Logo strip — fixed 1280px wide, clips horizontally per Figma */}
        <div className="content-stretch flex items-center overflow-x-clip overflow-y-auto relative shrink-0 w-[1280.001px]">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
              <div className="col-1 h-[100px] ml-0 mt-0 relative row-1 w-[91.196px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup3} />
              </div>
            </div>
            <div className="col-1 h-[54.18px] ml-[139.2px] mt-[22.7px] relative row-1 w-[138.514px]">
              <img
                alt="Meta Business Partner"
                className="absolute block inset-0 max-w-none size-full object-contain"
                src={icons.metaBusinessPartner}
              />
            </div>
            <div className="col-1 h-[54.18px] ml-[325.71px] mt-[22.91px] relative row-1 w-[138.514px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup1597883024} />
            </div>
            <div className="col-1 h-[69.257px] ml-[512.22px] mt-[15.37px] overflow-clip relative row-1 w-[138.514px]">
              <div className="absolute contents inset-[36.43%_5.4%_33.82%_5.26%]">
                <div className="absolute inset-[36.43%_5.4%_33.82%_5.26%]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup10} />
                </div>
              </div>
            </div>
            <div className="col-1 h-[43.991px] ml-[698.74px] mt-[28px] relative row-1 w-[138.515px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup1597883025} />
            </div>
            <div className="col-1 ml-[885.25px] mt-[8px] overflow-clip relative row-1 size-[84px]">
              <div className="absolute contents inset-[2.4%_1.83%_1.89%_1.11%]">
                <div className="absolute inset-[2.4%_1.83%_1.89%_1.11%]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgLayer12} />
                </div>
              </div>
            </div>
            <div className="col-1 ml-[885.25px] mt-[8px] overflow-clip relative row-1 size-[84px]">
              <div className="absolute contents inset-[2.4%_1.83%_1.89%_1.11%]">
                <div className="absolute inset-[2.4%_1.83%_1.89%_1.11%]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgLayer12} />
                </div>
              </div>
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[1017.25px] mt-[11.88px] place-items-start relative row-1">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
                <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[76.234px_76.233px] ml-0 mt-0 relative row-1 size-[76.233px]" style={{ maskImage: `url('${figmaAssets.imgGroup11}')` }}>
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup12} />
                </div>
              </div>
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[1141.49px] mt-[19.77px] place-items-start relative row-1">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
                <div className="col-1 h-[27.09px] ml-0 mt-0 relative row-1 w-[126.838px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup13} />
                </div>
                <p className="col-1 font-sans font-normal h-[33.152px] leading-[normal] ml-[0.05px] mt-[27.32px] not-italic relative row-1 text-[16px] text-white w-[138.46px]">
                  Advertising Partner
                </p>
              </div>
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[1318px] mt-0 place-items-start relative row-1">
              <div className="col-1 h-[100px] ml-0 mt-0 relative row-1 w-[91.196px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup3} />
              </div>
            </div>
            <div className="col-1 h-[54.18px] ml-[1457px] mt-[22.7px] relative row-1 w-[138.514px]">
              <img
                alt="Meta Business Partner"
                className="absolute block inset-0 max-w-none size-full object-contain"
                src={icons.metaBusinessPartner}
              />
            </div>
            <div className="col-1 h-[54.18px] ml-[1643px] mt-[22.91px] relative row-1 w-[138.514px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup1597883024} />
            </div>
            <div className="col-1 h-[69.257px] ml-[1829px] mt-[15.37px] overflow-clip relative row-1 w-[138.514px]">
              <div className="absolute contents inset-[36.43%_5.4%_33.82%_5.26%]">
                <div className="absolute inset-[36.43%_5.4%_33.82%_5.26%]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup10} />
                </div>
              </div>
            </div>
            <div className="col-1 h-[43.991px] ml-[2015px] mt-[28px] relative row-1 w-[138.515px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup1597883025} />
            </div>
            <div className="col-1 ml-[2201px] mt-[8px] overflow-clip relative row-1 size-[84px]">
              <div className="absolute contents inset-[2.4%_1.83%_1.89%_1.11%]">
                <div className="absolute inset-[2.4%_1.83%_1.89%_1.11%]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgLayer12} />
                </div>
              </div>
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[2333px] mt-[11.88px] place-items-start relative row-1">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
                <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[76.234px_76.233px] ml-0 mt-0 relative row-1 size-[76.233px]" style={{ maskImage: `url('${figmaAssets.imgGroup11}')` }}>
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup12} />
                </div>
              </div>
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[2457px] mt-[19.77px] place-items-start relative row-1">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
                <div className="col-1 h-[27.09px] ml-0 mt-0 relative row-1 w-[126.838px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgGroup13} />
                </div>
                <p className="col-1 font-sans font-normal h-[33.152px] leading-[normal] ml-[0.05px] mt-[27.32px] not-italic relative row-1 text-[16px] text-white w-[138.46px]">
                  Advertising Partner
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
