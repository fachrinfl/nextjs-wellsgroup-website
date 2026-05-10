/* eslint-disable @next/next/no-img-element */
/**
 * AI Brand Logo strip — Figma node 898:44058. Replaces the standard
 * "A Partner, Not a Vendor" + 7-logo partner strip on the AI & Search
 * Visibility parent page.
 *
 * 10 AI brand wordmarks/logos, distributed evenly via `justify-between`
 * across the 1280px content width. Per Figma the row mixes square
 * glyphs (`size-[64px]`) with wider wordmarks (`h-[32..48px]`,
 * `w-[85..189px]`).
 *
 * Asset sources:
 *  - OpenAI / Google AI / Copilot / Perplexity / Claude / Bing / xAI
 *    were downloaded from the Figma asset URLs and saved into
 *    `/public/icons/ai-brands/`.
 *  - Meta AI 2026, Google Gemini wordmark, and Apple Intelligence are
 *    rendered in Figma as 100+ overlaid vector mask paths, which
 *    don't export cleanly as a single asset. They render here as
 *    styled text fallbacks until proper flattened SVGs are dropped
 *    into the same folder.
 */

const aiBrands: readonly (
  | { kind: "image"; alt: string; src: string; height: number; width?: number }
  | { kind: "text"; alt: string; label: string; className: string }
)[] = [
  // 01 — OpenAI (ChatGPT knot logo)
  { kind: "image", alt: "OpenAI", src: "/icons/ai-brands/openai.svg", height: 48, width: 48 },
  // 02 — Google AI wordmark
  { kind: "image", alt: "Google AI", src: "/icons/ai-brands/google-ai.svg", height: 42, width: 190 },
  // 03 — Meta AI 2026 (raster from `/temp/Meta_AI_Logo_(2026) 1.png`)
  { kind: "image", alt: "Meta AI", src: "/icons/ai-brands/meta-ai.png", height: 64, width: 64 },
  // 04 — Microsoft Copilot ribbon
  { kind: "image", alt: "Microsoft Copilot", src: "/icons/ai-brands/copilot.svg", height: 48, width: 48 },
  // 05 — Google Gemini wordmark (raster from `/temp/Google_Gemini_logo 1.png`)
  { kind: "image", alt: "Gemini", src: "/icons/ai-brands/gemini.png", height: 42, width: 113 },
  // 06 — Perplexity (white crossed-lines glyph)
  { kind: "image", alt: "Perplexity", src: "/icons/ai-brands/perplexity.svg", height: 48, width: 48 },
  // 07 — Claude (orange asterisk + Claude wordmark)
  { kind: "image", alt: "Claude", src: "/icons/ai-brands/claude.svg", height: 32, width: 150 },
  // 08 — Apple Intelligence (text fallback — multi-mask SVG cluster)
  {
    kind: "text",
    alt: "Apple Intelligence",
    label: "Apple\nIntelligence",
    className:
      "font-display font-extrabold text-[14px] tracking-[-0.25px] bg-clip-text text-transparent bg-gradient-to-r from-[#ff5e62] via-[#d61eb1] to-[#7c3aed] whitespace-pre-line text-center leading-[1.1]",
  },
  // 09 — Bing
  { kind: "image", alt: "Bing", src: "/icons/ai-brands/bing.svg", height: 48, width: 118 },
  // 10 — xAI
  { kind: "image", alt: "xAI", src: "/icons/ai-brands/xai.svg", height: 48, width: 44 },
];

export function AiBrandLogoStrip() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[64px] overflow-clip w-full">
      <div className="flex items-center justify-between max-w-[1280px] w-full px-[16px]">
        {aiBrands.map((brand) =>
          brand.kind === "image" ? (
            <img
              key={brand.alt}
              alt={brand.alt}
              src={brand.src}
              className="block object-contain"
              style={{ height: brand.height, width: brand.width }}
            />
          ) : (
            <span key={brand.alt} className={brand.className}>
              {brand.label}
            </span>
          ),
        )}
      </div>
    </section>
  );
}
