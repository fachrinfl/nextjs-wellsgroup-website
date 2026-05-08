/**
 * Proven Systems in High-Stakes Industries — Figma node 538:5868.
 *
 * Centered heading + sub copy on the dark page background, then a
 * 4-up row of dark cards (`bg-[#333]`) showing the industry verticals
 * WellsGroup operates in (Logistics & Transportation, SaaS &
 * Subscription Products, Media & Content Ecosystems, Education &
 * Marketplace), then a gradient `Book a System Consultation` CTA.
 *
 * Pixel-perfect details per Figma:
 *  - Outer `pt-[100px] px-[80px]` fixed (no bottom padding —
 *    spacing to the next section is provided by that section's own
 *    top padding)
 *  - Inner stack `gap-[48px] items-center max-w-[1536px]`
 *  - Heading group `gap-[24px] items-center`:
 *    * H2 `Manrope ExtraBold 36/1.2` white centered
 *    * Sub copy `Inter Regular 16/1.6 #a0a7b8` centered
 *  - Cards row `flex gap-[48px] justify-center w-full`. We rely on
 *    flex's default `align-items: stretch` so card 03 (longest body)
 *    sets the row height and the other three stretch to match —
 *    matches Figma's `self-stretch` modifier on cards 01/02/04.
 *  - Each card `bg-[#333] flex-1 flex-col gap-[12px] items-start
 *    px-[25px] py-[33px] rounded-[32px]
 *    drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]`:
 *    * Number `Inter Bold 48/48 #a0a7b8`, absolute-positioned in a
 *      `h-[48px]` container so the digit's baseline locks to the
 *      card's top padding
 *    * Title `Manrope ExtraBold 20/28` white (wraps naturally —
 *      Logistics/SaaS/Media wrap to 2 lines, Education stays on 1)
 *    * Body `Inter Regular 14/1.6 #a0a7b8`
 *  - CTA: gradient `from-[#c635ff] to-[#0095df]` pill `px-[32px]
 *    py-[20px] rounded-[100px]`, label `Inter SemiBold 16/1.6`
 *    white "Book a System Consultation"
 */

type Industry = {
  number: string;
  title: string;
  description: string;
};

const industries: Industry[] = [
  {
    number: "01",
    title: "Logistics & Transportation",
    description: "Real-time dispatching and fleet management systems.",
  },
  {
    number: "02",
    title: "SaaS & Subscription Products",
    description: "Multi-tenant architectures and secure API layers.",
  },
  {
    number: "03",
    title: "Media & Content Ecosystems",
    description:
      "High-volume distribution platforms optimized for AI-driven search.",
  },
  {
    number: "04",
    title: "Education & Marketplace",
    description: "Secure portals and multi-channel support infrastructures.",
  },
];

function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <div className="bg-[#333] border border-transparent flex flex-1 flex-col gap-[12px] items-start min-w-px px-[25px] py-[33px] relative rounded-[32px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
      {/* Number — fixed-height container with absolute-positioned digit
          so the baseline aligns with Figma's top edge regardless of
          the digit's width (01/02 are narrower than 03/04). */}
      <div className="h-[48px] relative shrink-0 w-full">
        <p className="absolute font-sans font-bold leading-[48px] left-0 not-italic text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
          {industry.number}
        </p>
      </div>
      <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-white w-full">
        {industry.title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8] w-full">
        {industry.description}
      </p>
    </div>
  );
}

export function ProvenSystems() {
  return (
    <div className="flex flex-col items-center pt-[100px] px-[80px] relative shrink-0 w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1536px] relative shrink-0 w-full">
        {/* Heading group */}
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-center text-white w-full">
            Proven Systems in High-Stakes Industries
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[#a0a7b8] text-[16px] text-center w-full">
            WellsGroup operates a growing portfolio of digital platforms that
            handle real data and real transactions every day.
          </p>
        </div>

        {/* 4-up cards row — default `align-items: stretch` so 01/02/04
            grow to match card 03's height. */}
        <div className="flex gap-[48px] justify-center relative shrink-0 w-full">
          {industries.map((industry) => (
            <IndustryCard key={industry.number} industry={industry} />
          ))}
        </div>

        {/* Gradient CTA */}
        <button
          type="button"
          className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Book a System Consultation
          </span>
        </button>
      </div>
    </div>
  );
}
