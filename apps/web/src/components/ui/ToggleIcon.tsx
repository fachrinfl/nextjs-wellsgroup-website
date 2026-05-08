/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Shared expand/collapse glyph used by every accordion, FAQ row, and
 * card-list toggle on the site (SystemsWeCommand, the two service FAQs,
 * and the about-page numbered accordions). Renders a 48px black
 * rounded-square containing a plus icon when collapsed and a minus icon
 * when expanded, so the affordance reads identically across every
 * surface.
 *
 * Decorative only — the parent button supplies `aria-expanded` /
 * `aria-controls`, so the icon stays `aria-hidden`.
 */
export function ToggleIcon({ expanded }: { expanded: boolean }) {
  return (
    <div className="bg-[#0f0f0f] flex items-center justify-center rounded-[12px] shrink-0 size-[48px]">
      <img
        alt=""
        aria-hidden="true"
        src={expanded ? icons.minus : icons.plus}
        width={24}
        height={24}
        className="size-6"
      />
    </div>
  );
}
