/**
 * Strategic Partnership — Figma node 584:14241.
 *
 * Centered light "island" with two brand-gradient blur orbs (one
 * peeking in from above the panel, one from below). Sits between
 * Standards of Execution and the newsletter CTA on the About →
 * How We Operate page.
 *
 * Pixel-perfect against Figma:
 *  - Outer: `bg-[#fbfbfb] py-[100px] rounded-[64px] overflow-clip`
 *    (all 4 corners rounded — appears as a discrete light island
 *    against the page's dark background)
 *  - Two gradient orbs: each `w-[641px] h-[287px]` positioned at
 *    `top-[-279px]` / `bottom-[-279px]` (mostly outside the panel,
 *    bleeding in via `blur-[150px]`). Full color, no opacity — the
 *    blur softens them naturally.
 *  - Inner: `gap-[48px] items-center` between the heading group
 *    and the CTA button (NOT 24px — that's only the gap inside the
 *    heading group)
 *  - Heading group: `gap-[24px] items-start max-w-[672px]` containing
 *    the H2 wrapper and the body wrapper. Both children are
 *    `w-full` with `text-center`, so `items-start` and `items-center`
 *    on the parent are visually equivalent — match Figma's literal
 *    `items-start`.
 *  - H2: 36px Manrope ExtraBold, `text-[#0f0f0f]`, centered
 *  - Body: 16px Inter Regular, `text-[#333]`, centered
 *  - Button: `bg-[#0f0f0f] px-[32px] py-[20px] rounded-[100px]` with
 *    16px Inter Semi Bold white label
 */
export function StrategicPartnership() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center overflow-clip py-[100px] relative rounded-[64px] w-full">
      {/* Brand-gradient blur orbs — placed at absolute pixel offsets
          per Figma so they bleed in from above and below the panel.
          `left-1/2 -translate-x-1/2` keeps them centered at any
          viewport width (Figma uses `left-[399.5px]` against a
          1440-wide frame, which equals dead center). */}
      <div
        aria-hidden="true"
        className="absolute top-[-279px] left-1/2 -translate-x-1/2 w-[641px] h-[287px] bg-gradient-to-r from-[#d735ff] to-[#008adf] blur-[150px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-279px] left-1/2 -translate-x-1/2 w-[641px] h-[287px] bg-gradient-to-r from-[#d735ff] to-[#008adf] blur-[150px] pointer-events-none"
      />

      {/* Inner wrapper: gap-[48px] separates (heading + body) from the button */}
      <div className="flex flex-col gap-[48px] items-center relative w-full">
        {/* Heading + body container, max-w-[672px], gap-[24px] internal */}
        <div className="flex flex-col gap-[24px] items-start max-w-[672px] relative w-full">
          <div className="flex flex-col items-center relative w-full">
            <h2 className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
              Strategic Partnership
            </h2>
          </div>
          <div className="flex flex-col items-start relative w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center w-full">
              {`Operating as a technology builder means we value clarity and truth over marketing claims. We provide straightforward technical advice and take full responsibility for the outcomes of our work. At WellsGroup, our success is measured by the stability and efficiency of the systems we operate. `}
            </p>
          </div>
        </div>

        {/* CTA button */}
        <button
          type="button"
          className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] relative rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Get My Free Proposal
          </span>
        </button>
      </div>
    </div>
  );
}
