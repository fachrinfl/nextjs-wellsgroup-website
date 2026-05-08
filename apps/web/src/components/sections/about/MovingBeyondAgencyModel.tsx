/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Moving Beyond the Agency Model — Figma node 609:14523.
 *
 * Static 3-column section (NOT an accordion). Each column shows a
 * 64×64 outlined-circle icon, a 20px Manrope ExtraBold title, and a
 * 16px Inter Regular description, all centered. A gradient pill CTA
 * sits below all three columns.
 *
 * Section pixel-perfect:
 *  - Outer: `bg-[#0f0f0f] py-[100px]` (no horizontal padding;
 *    `items-center` outer + `max-w-[1280px]` inner per the page
 *    pattern), with a decorative brand-gradient blur orb behind the
 *    columns.
 *  - Inner: `gap-[48px] items-center max-w-[1280px]`
 *  - Heading group: `gap-[24px] items-center`
 *  - H2: 36px Manrope ExtraBold white, `h-[40px]`, centered, with
 *    Figma's two-layer text-shadow (warm orange glow + black drop)
 *  - Sub copy: 16px Inter Regular tertiary, centered, 3 lines
 *    (separated by `<br>` per Figma)
 *  - 3-column row: `flex gap-[48px] items-start` with each column
 *    `flex-[1_0_0] gap-[16px] items-center min-w-px`
 *  - Each column: 64×64 outlined circle with 24×24 icon centered,
 *    title (centered), description (centered)
 *  - Bottom CTA: gradient pill, `Book a System Consultation`
 */

type Pillar = {
  title: string;
  description: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
};

const pillars: Pillar[] = [
  {
    title: "Engineering with Purpose",
    description: `We build reliability and maintainability, avoiding fragile "quick-fix" solutions. `,
    iconSrc: icons.wwaEngineeringPurpose,
    iconWidth: 25,
    iconHeight: 20,
  },
  {
    title: "Operational Ownership",
    description:
      "Our role continues after launch, ensuring systems adapt as business needs evolve. ",
    iconSrc: icons.wwaOperationalOwnership,
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    title: "Scalable Infrastructure",
    description:
      "We design foundations that allow businesses to expand without technical bottlenecks. ",
    iconSrc: icons.wwaScalableInfrastructure,
    iconWidth: 24,
    iconHeight: 24,
  },
];

function PillarColumn({ pillar }: { pillar: Pillar }) {
  return (
    <div className="flex flex-[1_0_0] flex-col gap-[16px] items-center min-w-px relative">
      <div className="border border-[#a0a7b8] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
        <img
          alt=""
          aria-hidden="true"
          src={pillar.iconSrc}
          width={pillar.iconWidth}
          height={pillar.iconHeight}
          className="block"
          style={{
            width: `${pillar.iconWidth}px`,
            height: `${pillar.iconHeight}px`,
          }}
        />
      </div>
      <div className="flex flex-col items-center w-full">
        <p className="font-display font-extrabold leading-[28px] text-[20px] text-center text-white w-full">
          {pillar.title}
        </p>
      </div>
      <div className="flex flex-col items-center w-full">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
          {pillar.description}
        </p>
      </div>
    </div>
  );
}

export function MovingBeyondAgencyModel() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center overflow-clip py-[100px] relative w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] relative z-10 w-full">
        {/* Heading + sub copy */}
        <div className="flex flex-col gap-[24px] items-center w-full">
          <div className="flex flex-col items-center w-full">
            <h2
              className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              Moving Beyond the Agency Model
            </h2>
          </div>
          <div className="flex flex-col items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full whitespace-pre-wrap">
              {`The traditional IT agency model often focuses on short-term project delivery. At WellsGroup, we operate with an owner’s mindset. `}
              <br />
              {`We understand that the true test of any digital system happens in production, under the pressure of real users and live data.`}
              <br />
              {`Since our founding in 2022, we have structured our company to support the entire lifecycle of a system: `}
            </p>
          </div>
        </div>

        {/* 3-column row */}
        <div className="flex gap-[48px] items-start relative w-full">
          {pillars.map((pillar) => (
            <PillarColumn key={pillar.title} pillar={pillar} />
          ))}
        </div>

        {/* Bottom CTA */}
        <button
          type="button"
          className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] relative rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Book a System Consultation
          </span>
        </button>
      </div>

      {/* Decorative gradient blur orb behind the bottom of the
          section. Figma anchors it at `top-[674px]` — which on its
          1440px frame puts most of the 287px-tall orb below the
          section's content. We translate that responsively as
          `bottom-[-150px]` so the orb sits at the very back, half
          inside the section (behind the CTA + pillars) and half
          peeking under it, while the parent's `overflow-clip`
          contains the bleed so it never washes into the following
          section. The wrapper sits at `z-0` and the inner content at
          `z-10` so the orb stays strictly behind everything. */}
      <div
        aria-hidden="true"
        className="absolute bg-gradient-to-r blur-[150px] bottom-[-150px] from-[#d735ff] h-[287px] left-1/2 -translate-x-1/2 to-[#008adf] w-[641px] z-0 pointer-events-none"
      />
    </div>
  );
}
