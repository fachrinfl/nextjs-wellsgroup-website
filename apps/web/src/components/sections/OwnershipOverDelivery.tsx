/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Ownership Over Delivery — Why We Are Not An Agency. Figma node
 * 538:5668 (second half).
 *
 * Closes the continuous `bg-[#fbfbfb]` panel that started at
 * <CrossServiceEcosystem /> by carrying the bottom-only rounding
 * (`rounded-bl-[64px] rounded-br-[64px]`). Heading group at top, two
 * comparison cards (Traditional Agency Model vs WellsGroup Operator
 * Model) side-by-side, and a dark `Get My Free Proposal` CTA below.
 *
 * Pixel-perfect details per Figma:
 *  - Outer `bg-[#fbfbfb] pt-[100px] pb-[100px] px-[80px]
 *    rounded-bl-[64px] rounded-br-[64px]` (the `pt-[100px]` provides
 *    the 100px gap from the Lifecycle cards above)
 *  - Inner stack `gap-[48px] items-center max-w-[1280px]`
 *  - Heading group `gap-[24px] items-center max-w-[840px]`:
 *    * H2 `Manrope ExtraBold 36/1.2 #0f0f0f` centered, two lines via
 *      explicit break — "Ownership Over Delivery - \nWhy We Are Not
 *      An Agency"
 *    * Sub copy `Inter Regular 16/1.6 #333` centered
 *  - Compare row `flex gap-[48px] items-start`, two `flex-1` cards:
 *    * Left "Traditional Agency Model": `bg-[#a0a7b8]` (gray) card,
 *      title `Manrope ExtraBold 24/32 white`, list `gap-[24px]` with
 *      14×14 X icon + 16/1.6 `#f8fafc` text
 *    * Right "WellsGroup Operator Model": `bg-[#333]` card with a
 *      gradient "Superior" pill in the top-right corner
 *      (`px-[24px] py-[8px] rounded-bl-[12px]`, `Inter SemiBold
 *      12/16` white tracking-[1.2px] uppercase). List items use
 *      20×20 check icons.
 *  - CTA `bg-[#0f0f0f] px-[32px] py-[20px] rounded-[100px]`,
 *    label `Inter SemiBold 16/1.6` white "Get My Free Proposal"
 */

type CompareItem = {
  text: string;
  /** Optional `<br>` break in the middle of the text */
  break?: number;
};

const traditionalItems: CompareItem[] = [
  { text: "Project-Based: They deliver a website or app and move to the next client." },
  { text: "Fragmented Tools: A collection of \"zaps\" and plugins that create technical debt." },
  { text: "Short-Term Results: Focuses on clicks and impressions that fade over time." },
  { text: "Reactive Support: You call them when something breaks; \nthey bill by the hour." },
];

const operatorItems: CompareItem[] = [
  { text: "Ownership-Based: We build the system and remain accountable for its performance." },
  { text: "Unified Architecture: A custom-engineered ecosystem where every tool \"talks\" to the next." },
  { text: "Long-Term Stability: Focuses on uptime, data integrity, and scalable infrastructure." },
  { text: "Proactive Operation: We monitor the system 24/7 to resolve issues before they impact you." },
];

function CompareList({
  items,
  iconSrc,
  iconSize,
}: {
  items: CompareItem[];
  iconSrc: string;
  iconSize: number;
}) {
  return (
    <div className="flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      {items.map((item) => (
        <div
          key={item.text}
          className="flex gap-[16px] items-center relative shrink-0 w-full"
        >
          <div
            className="relative shrink-0"
            style={{ width: `${iconSize}px`, height: `${iconSize}px` }}
          >
            <img
              alt=""
              aria-hidden="true"
              className="absolute block inset-0 max-w-none size-full"
              src={iconSrc}
            />
          </div>
          <p className="flex-1 font-sans font-normal leading-[1.6] min-w-px text-[#f8fafc] text-[16px] whitespace-pre-wrap">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}

export function OwnershipOverDelivery() {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center pb-[100px] pt-[100px] px-[80px] relative rounded-bl-[64px] rounded-br-[64px] shrink-0 w-full -mt-px">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] relative shrink-0 w-full">
        {/* Heading group */}
        <div className="flex flex-col gap-[24px] items-center max-w-[840px] relative shrink-0 w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full whitespace-pre-wrap">
            {"Ownership Over Delivery - \nWhy We Are Not An Agency"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[#333] text-[16px] text-center w-full">
            Most digital providers focus on &ldquo;campaigns&rdquo; and &ldquo;projects&rdquo;
            that look good on paper but fail under the pressure of real-world operations.
            We engineer for System Sovereignty.
          </p>
        </div>

        {/* Compare row — two cards side by side */}
        <div className="flex gap-[48px] items-start relative shrink-0 w-full">
          {/* Traditional Agency Model — gray card */}
          <div className="bg-[#a0a7b8] border border-transparent flex flex-1 flex-col gap-[12px] items-start min-w-px px-[49px] py-[33px] relative rounded-[32px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
              The Traditional Agency Model
            </h3>
            <CompareList
              items={traditionalItems}
              iconSrc={icons.ownershipX}
              iconSize={14}
            />
          </div>

          {/* WellsGroup Operator Model — dark card with Superior corner pill */}
          <div className="bg-[#333] border border-transparent flex flex-1 flex-col gap-[12px] items-start min-w-px overflow-clip px-[49px] py-[33px] relative rounded-[32px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
              The WellsGroup Operator Model
            </h3>
            {/* "Superior" gradient corner pill */}
            <div className="absolute bg-gradient-to-r from-[#d735ff] to-[#008adf] right-[-1px] top-[-1px] rounded-bl-[12px]">
              <div className="flex flex-col items-start px-[24px] py-[8px] relative">
                <span className="font-sans font-semibold h-[16px] flex items-center leading-[16px] text-[12px] text-white tracking-[1.2px] uppercase whitespace-nowrap">
                  Superior
                </span>
              </div>
            </div>
            <CompareList
              items={operatorItems}
              iconSrc={icons.ownershipCheck}
              iconSize={20}
            />
          </div>
        </div>

        {/* CTA */}
        <button
          type="button"
          className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
        >
          <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
            Get My Free Proposal
          </span>
        </button>
      </div>
    </div>
  );
}
