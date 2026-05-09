import { ContactFormCard } from "@/components/ui/ContactFormCard";

/**
 * Shared hero shell for the Web Design & Development sub-service pages
 * (Branding, Custom Design, WordPress, Hosting, ADA Compliance). Visual
 * is identical to `WebDesignHero` — eyebrow pill on top, two-line title,
 * description paragraph, single primary CTA, frosted ContactFormCard
 * on the right — so every sub-service page lands with the same shell.
 *
 * `titleLines` is rendered as separate `<span className="block">`s so
 * the caller controls explicit line breaks (matches the pattern used in
 * every other hero on the site).
 */
export function SubServiceHero({
  eyebrow,
  titleLines,
  description,
  ctaLabel = "Book a Consultation",
}: {
  /**
   * Optional uppercase pill rendered above the H1. When omitted (e.g.
   * the PPC Marketing parent page), the H1 sits directly under the
   * navbar with the description and CTA below it.
   */
  eyebrow?: string;
  titleLines: readonly [string, string] | readonly [string, string, string];
  /**
   * One-paragraph descriptions stay as a string. Pages with multiple
   * Figma-spec'd paragraphs pass a readonly array — each entry renders
   * as its own `<p>` with the same body styling, separated by the
   * default `gap-[12px]` from the wrapping flex column.
   */
  description: string | readonly string[];
  ctaLabel?: string;
}) {
  const paragraphs =
    typeof description === "string" ? [description] : description;
  return (
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start w-full">
              {eyebrow ? (
                <span className="inline-flex flex-col items-center bg-[rgba(255,255,255,0.1)] px-[16px] py-[8px] rounded-[100px]">
                  <span className="font-sans font-medium leading-[15px] text-[10px] text-white tracking-[0.25px] uppercase">
                    {eyebrow}
                  </span>
                </span>
              ) : null}
              <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
                {titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </div>
            <div className="flex flex-col gap-[12px] items-start w-full">
              {paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="flex gap-[16px] items-start pt-[16px] w-full">
            <button
              type="button"
              className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                {ctaLabel}
              </span>
            </button>
          </div>
        </div>

        <ContactFormCard />
      </div>
    </div>
  );
}
