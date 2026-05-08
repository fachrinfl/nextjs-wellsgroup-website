/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

/**
 * Revenue Engine Funnel — Figma node 537:5490.
 *
 * Transparent section (the dark `#0f0f0f` background comes from the
 * page root) holding a heading + sub copy, the gradient sales-funnel
 * graphic, a 4-column row of bullet lists, and a gradient CTA pill.
 *
 * Pixel-perfect details per Figma:
 *  - Outer `flex flex-col items-center py-[100px]` — NO horizontal
 *    padding (the `max-w-[1280px]` rail centers itself)
 *  - Background blur orb: gradient `#d735ff → #008adf` blob,
 *    `blur-[150px] h-[287px] w-[641px]` positioned `top-[-226px]
 *    left-[399.5px]` per Figma
 *  - Inner stack `gap-[32px] items-center max-w-[1280px]`
 *  - Heading group `gap-[24px]`:
 *    * H2 `Manrope ExtraBold 36/1.2` white centered, two lines via
 *      explicit `<br>` after "See How Each Piece of "
 *    * Sub copy `Inter Regular 16/1.6 #a0a7b8`, fixed `h-[48px]
 *      w-[672px]` outer with inner `w-[650.2px]` matching Figma's
 *      auto-derived two-line width
 *  - Funnel block `gap-[24px] pb-[16px]`:
 *    * Funnel graphic at `h-[320px] w-[313px]` (mask-image stack)
 *    * 4-column row `flex gap-[32px] items-start`, each col `flex-1`,
 *      `gap-[16px]` vertical, with a 24/32 white title and an 18/1.6
 *      `#a0a7b8` bulleted list
 *  - CTA: gradient `from-[#c635ff] to-[#0095df]` pill, fixed
 *    `px-[32px] py-[20px] rounded-[100px]`, label `Inter SemiBold
 *    16/1.6` white
 *
 * The funnel itself uses the original Figma mask-image stack (loaded
 * from `figmaAssets.imgG20XX`) — these are remote Figma asset URLs
 * baked into the export. We keep that intact so the visual matches
 * Figma exactly; switching to a single flat PNG would lose the
 * layered translucent slices.
 */

type Column = {
  /** Heading lines — rendered with `<br>` between them when length > 1 */
  titleLines: string[];
  bullets: string[];
};

const columns: Column[] = [
  {
    titleLines: ["Strategic Revenue Architecture"],
    bullets: [
      "Proprietary WellsOpsFX Platform",
      "AI Search Tracking & Attribution",
      "CRM Integrations",
      "Channel-Based ROI Forecasting",
    ],
  },
  {
    titleLines: ["Maximize Website ", "Traffic"],
    bullets: [
      "PPC & Paid Media Systems",
      "Social Media Advertising Integration",
      "Conversion Rate Optimization Frameworks",
      "Local SEO & Marketplace Visibility",
    ],
  },
  {
    titleLines: ["Boost Sales ", "Efficiency"],
    bullets: [
      "CRM Engineering (Salesforce, HubSpot, Zoho)",
      "Phone Call Tracking + AI Insights",
      "Sales Enablement Technology",
      "Lead Nurture Automation",
    ],
  },
  {
    titleLines: ["Continuous Revenue Optimization"],
    bullets: [
      "Ongoing monitoring of ROI channels",
      "Predictive analytics for scaling",
      "Unified reporting dashboards",
      "Proactive system operation & updates",
    ],
  },
];

function FunnelGraphic() {
  // Preserved verbatim from Figma export — a stack of mask-image
  // layers that compose the gradient sales-funnel graphic.
  return (
    <div className="h-[320px] overflow-clip relative shrink-0 w-[313px]">
      <div className="absolute contents inset-[-2.36%_-51.6%_-4.92%_-43.49%]">
        <div className="absolute contents inset-[-2.27%_-51.59%_-4.86%_-42.9%]">
          <div className="absolute contents inset-[-2.27%_-51.59%_-4.86%_-42.9%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.27%_-51.59%_-4.86%_-42.9%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[74.33%_35.51%_2.91%_35.51%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[74.33%_35.51%_2.91%_35.51%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-245.434px_-245.13px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2044} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[74.33%_35.51%_2.91%_35.51%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-245.434px_-245.13px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2047} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents inset-[-2.27%_-51.59%_-4.86%_-42.9%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.27%_-51.59%_-4.86%_-42.9%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[71.33%_35.51%_22.98%_35.51%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[71.33%_35.51%_22.98%_35.51%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-245.434px_-235.531px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2059} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[71.33%_35.51%_22.98%_35.51%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-245.434px_-235.531px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2063} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents inset-[-2.36%_-51.07%_-4.77%_-43.43%]">
          <div className="absolute contents inset-[-2.36%_-51.07%_-4.77%_-43.43%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.36%_-51.07%_-4.77%_-43.43%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[51.42%_28.28%_25.81%_28.28%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[51.42%_28.28%_25.81%_28.28%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-224.43px_-172.072px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2075} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[51.42%_28.28%_25.81%_28.28%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-224.43px_-172.072px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2079} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents inset-[-2.36%_-51.07%_-4.77%_-43.43%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.36%_-51.07%_-4.77%_-43.43%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[48.57%_28.28%_45.74%_28.28%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[48.57%_28.28%_45.74%_28.28%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-224.43px_-162.969px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2091} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[48.57%_28.28%_45.74%_28.28%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-224.43px_-162.969px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2095} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents inset-[-2.21%_-51.01%_-4.92%_-43.49%]">
          <div className="absolute contents inset-[-2.21%_-51.01%_-4.92%_-43.49%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.21%_-51.01%_-4.92%_-43.49%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[28.59%_18.39%_48.64%_18.39%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[28.59%_18.39%_48.64%_18.39%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-193.688px_-98.559px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2107} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[28.59%_18.39%_48.64%_18.39%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-193.688px_-98.559px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2111} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents inset-[-2.21%_-51.01%_-4.92%_-43.49%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.21%_-51.01%_-4.92%_-43.49%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[25.74%_18.39%_68.57%_18.39%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[25.74%_18.39%_68.57%_18.39%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-193.688px_-89.454px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2123} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[25.74%_18.39%_68.57%_18.39%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-193.688px_-89.454px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2043}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2127} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute contents inset-[-2.27%_-51.29%_-4.86%_-43.21%]">
          <div className="absolute contents inset-[-2.27%_-51.29%_-4.86%_-43.21%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.27%_-51.29%_-4.86%_-43.21%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[5.76%_3.07%_71.47%_3.07%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[5.76%_3.07%_71.47%_3.07%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-144.832px_-25.691px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2139}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2140} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[5.76%_3.07%_71.47%_3.07%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-144.832px_-25.691px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2139}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2143} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents inset-[-2.27%_-51.29%_-4.86%_-43.21%]" style={{ containerType: "size" }}>
            <div className="absolute contents inset-[-2.27%_-51.29%_-4.86%_-43.21%]" style={{ containerType: "size" }}>
              <div className="absolute contents inset-[2.91%_3.07%_91.4%_3.07%]" style={{ containerType: "size" }}>
                <div className="absolute flex inset-[2.91%_3.07%_91.4%_3.07%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-144.832px_-16.588px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2155}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2156} />
                    </div>
                  </div>
                </div>
                <div className="absolute flex inset-[2.91%_3.07%_91.4%_3.07%] items-center justify-center" style={{ containerType: "size" }}>
                  <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-144.832px_-16.588px] mask-size-[608.778px_342.812px] relative size-full" style={{ maskImage: `url('${figmaAssets.imgG2155}')` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={figmaAssets.imgG2159} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RevenueEngineFunnel() {
  return (
    <div className="flex flex-col items-center overflow-clip py-[100px] relative shrink-0 w-full">
      {/* Background gradient blur orb */}
      <div
        aria-hidden="true"
        className="absolute bg-gradient-to-r blur-[150px] from-[#d735ff] h-[287px] left-[399.5px] to-[#008adf] top-[-226px] w-[641px] pointer-events-none"
      />

      <div className="flex flex-col gap-[32px] items-center max-w-[1280px] relative shrink-0 w-full">
        {/* Heading group */}
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <div className="flex flex-col items-center relative shrink-0 w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-center text-white w-full whitespace-pre-wrap">
              {"See How Each Piece of \nOur Revenue Engine Grows Your Business"}
            </h2>
          </div>
          <div className="flex flex-col h-[48px] items-center relative shrink-0 w-[672px]">
            <p className="font-sans font-normal h-[48px] flex items-center leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-[650.2px]">
              Connected technology systems and digital strategies work together to drive
              measurable growth, while unified architecture makes every result attributable.
            </p>
          </div>
        </div>

        {/* Funnel + 4-column row */}
        <div className="flex flex-col gap-[24px] items-center pb-[16px] relative shrink-0 w-full">
          <FunnelGraphic />

          <div className="flex gap-[32px] items-start relative shrink-0 w-full">
            {columns.map((col) => (
              <div
                key={col.titleLines.join(" ")}
                className="flex flex-1 flex-col gap-[16px] items-start min-w-px relative"
              >
                <div className="flex flex-col items-center relative shrink-0 w-full">
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white w-full whitespace-pre-wrap">
                    {col.titleLines.length > 1
                      ? col.titleLines.map((line, i) => (
                          <span key={i}>
                            {line}
                            {i < col.titleLines.length - 1 ? <br aria-hidden="true" /> : null}
                          </span>
                        ))
                      : col.titleLines[0]}
                  </h3>
                </div>
                <div className="flex flex-col items-center relative shrink-0 w-full">
                  <div className="font-sans font-normal leading-[0] text-[18px] text-[#a0a7b8] w-full">
                    <ul className="list-disc">
                      {col.bullets.map((bullet, i) => (
                        <li
                          key={bullet}
                          className={`ms-[27px] ${i < col.bullets.length - 1 ? "mb-0" : ""}`}
                        >
                          <span className="leading-[1.6]">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          type="button"
          className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Get My Custom Strategy Proposal
          </span>
        </button>
      </div>
    </div>
  );
}
