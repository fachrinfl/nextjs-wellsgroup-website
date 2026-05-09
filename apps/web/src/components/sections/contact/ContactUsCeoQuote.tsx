/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * "Let's Discuss Your Operations" — Figma node 831:25913.
 *
 * Light card sitting on the page's outer dark background, with the
 * CEO portrait on the left (asymmetric `rounded-bl-[84px]
 * rounded-tr-[84px]` corners — only those two are rounded; the other
 * two are square) and the quote block on the right.
 *
 * Right column rhythm:
 *   gradient-tinted 64×64 quote glyph → 36px H2 → 16/1.6 quote body
 *   → 4px gap → 24/32 author name + 14/1.6 role/company
 */
export function ContactUsCeoQuote() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        {/* Left: CEO portrait — asymmetric rounded corners (top-left
            and bottom-right are square; top-right and bottom-left are
            rounded 84px). */}
        <div className="bg-[#100a08] h-[608px] flex-1 rounded-bl-[84px] rounded-tr-[84px] overflow-hidden">
          <img
            alt="Javokhir Khasanov, Chief Executive Officer of WellsGroup"
            src="/images/contact/ceo-portrait.png"
            className="block size-full object-cover"
          />
        </div>

        {/* Right: quote glyph + heading + quote body + author. */}
        <div className="flex flex-col flex-1 gap-[24px] items-start min-w-px">
          <img
            alt=""
            aria-hidden="true"
            src={icons.quote}
            className="block size-[64px]"
          />
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            {"Let's Discuss Your Operations"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#0f0f0f]">
            {
              "“Sustainable businesses are built on strong foundations. We don't just deliver projects; we take responsibility for the systems that run your daily operations. Our goal is to ensure your technology works as hard as your team does.”"
            }
          </p>
          <div className="flex flex-col gap-[4px] items-start">
            <p className="font-display font-extrabold leading-[32px] text-[24px] text-[#0f0f0f]">
              Javokhir Khasanov
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#0f0f0f]">
              Chief Executive Officer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
