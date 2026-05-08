import type { ReactNode } from "react";

type ReadyToTransformProps = {
  /** Override the heading. Defaults to the How We Operate copy. */
  heading?: string;
  /**
   * Override the supporting copy. Accepts a string (rendered as a
   * single paragraph) or a ReactNode for multi-paragraph content.
   * Defaults to the How We Operate copy.
   */
  description?: ReactNode;
};

const DEFAULT_HEADING = "Ready to Transform Your Operations?";
const DEFAULT_DESCRIPTION =
  "Partner with WellsGroup to ensure uptime, reliability, and long-term technical accountability.";

/**
 * Two-column band sitting inside a light section: heading on the left,
 * supporting copy + black pill CTA on the right. Reused across About
 * pages — pass `heading` and `description` to override the default copy.
 */
export function ReadyToTransform({
  heading = DEFAULT_HEADING,
  description = DEFAULT_DESCRIPTION,
}: ReadyToTransformProps = {}) {
  return (
    <div className="bg-[#fbfbfb] flex flex-col items-center rounded-bl-[64px] rounded-br-[64px] pb-[100px] w-full">
      <div className="flex flex-row gap-[64px] items-start justify-between max-w-[1280px] w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0a1f44] max-w-[672px]">
          {heading}
        </h2>
        <div className="flex flex-col gap-[32px] items-start flex-1">
          <div className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full flex flex-col gap-[12px]">
            {typeof description === "string" ? (
              <p>{description}</p>
            ) : (
              description
            )}
          </div>
          <button
            type="button"
            className="bg-[#0f0f0f] flex items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 shrink-0"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Get My Free Proposal
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
