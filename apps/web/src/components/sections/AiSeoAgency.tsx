/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * AI SEO Agency — Figma node 194:4213.
 *
 * Light cream-leaning panel (`bg-[#fbfbfb] rounded-[64px]`) holding:
 *  1. Heading group ("The Best AI SEO Agency for AI Visibility" + sub)
 *  2. Three dark stat cards (`+5,556%`, `+404%`, `+1,078%`)
 *  3. Four numbered rows with icon + title + description, separated
 *     by 1px `#0f0f0f` bottom hairlines
 *  4. Bottom copy + dark `Build My AI SEO Strategy` CTA
 *
 * Pixel-perfect details per Figma:
 *  - Outer `bg-[#fbfbfb] gap-[84px] px-[80px] py-[100px] rounded-[64px]`
 *    (note the unusual outer `gap-[84px]` between the inner stack and
 *    surrounding sections — preserved from Figma)
 *  - Inner stack `gap-[48px] items-start max-w-[1280px]`
 *  - Heading group `gap-[24px]`: H2 `Manrope ExtraBold 36/1.2 h-[40px]`
 *    `#0f0f0f` centered, sub `Inter Regular 16/1.6 #333` centered
 *  - Stat row `flex gap-[48px] items-start justify-center`, three
 *    `flex-1` cards each `bg-[#333] gap-[12px] items-center px-[49px]
 *    py-[33px] rounded-[32px]
 *    drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]`:
 *    * value `Manrope ExtraBold 44/44` white
 *    * label `Manrope ExtraBold 20/28` `#a0a7b8`
 *  - List rows `flex gap-[24px] items-center pb-[24px]
 *    border-b #0f0f0f`, each row holds three `flex-1` columns:
 *    * `[1]` `h-[48px]` with absolute-positioned number
 *      `Inter Bold 48/48 #333`
 *    * `[1]` `gap-[24px] items-center` containing a 64×64 1px `#0f0f0f`
 *      border circle (24×24 icon inside) and a `Manrope ExtraBold
 *      20/28 #0f0f0f` title
 *    * `[1]` body `Inter Regular 16/1.6 #333`
 *  - Bottom group `gap-[48px]` centered: two-paragraph copy
 *    (`Inter Regular 16/1.6 #333` centered, split via `\n` paragraphs),
 *    then dark CTA pill `bg-[#0f0f0f] px-[32px] py-[20px]
 *    rounded-[100px]`
 */

type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "+5,556%", label: "AI Referral Traffic (2025)" },
  { value: "+404%", label: "Gemini Traffic (2025)" },
  { value: "+1,078%", label: "ChatGPT Search Traffic (2025)" },
];

type Row = {
  number: string;
  iconSrc: string;
  title: string;
  /** body text — supports an optional middle italic span */
  body: string;
};

const rows: Row[] = [
  {
    number: "01",
    iconSrc: icons.eyeStar,
    title: "AI Mode Visibility",
    body: "Google AI Mode redefines how customers discover businesses, prioritizing zero-click answers over traditional search results. WellsGroup’s AI SEO experts optimize your content for passage-level targeting and conversational queries to build topical authority that AI recognizes.",
  },
  {
    number: "02",
    iconSrc: icons.aiSearch,
    title: "AI Overviews Visibility",
    body: "Get cited as a trusted source in Google AI Overviews and drive traffic even when users don’t click through traditional results. Our LLM SEO approach structures content to answer layered user queries, earning authentic reviews and boosting your online presence.",
  },
  {
    number: "03",
    iconSrc: icons.openAi,
    title: "ChatGPT Search Optimization",
    body: "Our ChatGPT SEO strategies leverage digital PR to build external brand mentions and create high-quality, digestible content that appears in the forums and authoritative sources the LLM pulls from.",
  },
  {
    number: "04",
    iconSrc: icons.geminiAi,
    // Figma duplicates this label at row 04 (same as row 03);
    // matching the Figma source verbatim.
    title: "ChatGPT Search Optimization",
    body: "Our ChatGPT SEO strategies leverage digital PR to build external brand mentions and create high-quality, digestible content that appears in the forums and authoritative sources the LLM pulls from.",
  },
];

export function AiSeoAgency() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col gap-[84px] items-center px-[80px] py-[100px] relative rounded-[64px] shrink-0 w-full">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] relative shrink-0 w-full">
        {/* Heading group */}
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <div className="flex flex-col items-center relative shrink-0 w-full">
            <h2 className="font-display font-extrabold h-[40px] flex items-center justify-center leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
              The Best AI SEO Agency for AI Visibility
            </h2>
          </div>
          <div className="flex flex-col items-start relative shrink-0 w-full">
            <p className="font-sans font-normal leading-[1.6] text-[#333] text-[16px] text-center w-full">
              Helping Businesses Dominate Large Language Model AI Search
            </p>
          </div>
        </div>

        {/* Stat cards */}
        <div className="flex gap-[48px] items-start justify-center relative shrink-0 w-full">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#333] border border-transparent flex flex-1 flex-col gap-[12px] items-center justify-center min-w-px px-[49px] py-[33px] relative rounded-[32px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
            >
              <p className="font-display font-extrabold leading-[44px] text-[44px] text-white">
                {stat.value}
              </p>
              <p className="font-display font-extrabold leading-[28px] text-[20px] text-[#a0a7b8] text-center whitespace-nowrap">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Numbered rows */}
        <div className="flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-full">
          {rows.map((row) => (
            <div
              key={row.number}
              className="border-b border-[#0f0f0f] border-solid flex gap-[24px] items-center pb-[24px] relative shrink-0 w-full"
            >
              {/* Number */}
              <div className="flex-1 h-[48px] min-w-px relative">
                <p className="absolute font-sans font-bold leading-[48px] left-0 not-italic text-[#333] text-[48px] top-0 whitespace-nowrap">
                  {row.number}
                </p>
              </div>

              {/* Icon + title */}
              <div className="flex flex-1 gap-[12px] items-start min-w-px relative">
                <div className="flex flex-1 flex-col items-start justify-center min-w-px relative">
                  <div className="flex gap-[24px] items-center relative shrink-0 w-full">
                    <div className="border border-[#0f0f0f] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
                      <img
                        alt=""
                        aria-hidden="true"
                        src={row.iconSrc}
                        width={24}
                        height={24}
                        className="block size-[24px]"
                      />
                    </div>
                    <h3 className="flex-1 font-display font-extrabold leading-[28px] min-w-px text-[20px] text-[#0f0f0f]">
                      {row.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-1 flex-col items-start min-w-px relative">
                <p className="font-sans font-normal leading-[1.6] text-[#333] text-[16px] w-full">
                  {row.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom copy + CTA */}
        <div className="flex flex-col gap-[48px] items-center relative shrink-0 w-full">
          <div className="flex flex-col items-center relative shrink-0 w-full">
            <p className="font-sans font-normal leading-[1.6] text-[#333] text-[16px] text-center w-full whitespace-pre-wrap">
              {"Rapid advances in generative AI models have reshaped how content is discovered and consumed. Traditional SEO is no longer enough.\nWellsGroup optimizes for AI-first discovery, ensuring your business remains visible in AI-driven search environments."}
            </p>
          </div>
          <button
            type="button"
            className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Build My AI SEO Strategy
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
