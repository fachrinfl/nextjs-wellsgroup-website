/**
 * Operational Excellence — Figma node 194:4184 ("Metrics Section").
 *
 * Dark `bg-[#0f0f0f]` strip with asymmetric rounded corners
 * (`rounded-bl-[48px] rounded-tr-[48px]`) holding a centered heading +
 * subhead and a 4-column stats grid (99.9%, 65%, 0, 100%).
 *
 * Pixel-perfect details per Figma:
 *  - Outer `bg-[#0f0f0f] py-[80px] rounded-bl-[48px] rounded-tr-[48px]`
 *    (no horizontal padding here — it lives on the inner rail)
 *  - Inner rail `flex flex-col gap-[48px] max-w-[1280px] px-[32px]`
 *  - Heading group `gap-[24px] items-center`:
 *    * H2 `Manrope ExtraBold 36/1.2` white, `h-[40px]` centered
 *    * Sub copy `Inter Regular 16/1.6 #a0a7b8`, `h-[48px] w-[672px]`
 *      with text inside fixed at `w-[650.2px]` (Figma's auto-derived
 *      width for the two-line copy at 16px)
 *  - Stats grid `grid-cols-4 gap-x-[48px] gap-y-[48px]` always 4-up;
 *    each cell stacks `gap-[8px]`:
 *    * value `Manrope ExtraBold 44/44`, `h-[48px]` white centered
 *    * label `Inter SemiBold 14/20`, `h-[16px]` `#a0a7b8` centered
 */

const stats = [
  { value: "99.9%", label: "Production Uptime" },
  { value: "65%", label: "Reduction in Manual Load" },
  { value: "0", label: "Latency Data Flow" },
  { value: "100%", label: "Data Sovereignty" },
] as const;

export function OperationalExcellence() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center overflow-clip py-[80px] relative rounded-bl-[48px] rounded-tr-[48px] shrink-0 w-full">
      <div className="flex flex-col gap-[48px] items-start max-w-[1280px] px-[32px] relative shrink-0 w-full">
        {/* Heading group */}
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <div className="flex flex-col items-center relative shrink-0 w-full">
            <h2 className="font-display font-extrabold h-[40px] flex items-center justify-center leading-[1.2] text-[36px] text-center text-white w-full">
              Our Operational Excellence in Numbers
            </h2>
          </div>
          <div className="flex flex-col h-[48px] items-center relative shrink-0 w-[672px]">
            <p className="font-sans font-normal h-[48px] flex items-center leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-[650.2px]">
              We don&apos;t measure success in &ldquo;likes&rdquo;&mdash;we measure it in
              Efficiency and Reliability. These metrics represent the average performance
              across our operated portfolio.
            </p>
          </div>
        </div>

        {/* 4-up stats grid */}
        <div className="grid grid-cols-4 gap-x-[48px] gap-y-[48px] relative shrink-0 w-full">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-[8px] items-start relative shrink-0"
            >
              <div className="flex flex-col items-center relative shrink-0 w-full">
                <p className="font-display font-extrabold h-[48px] flex items-center justify-center leading-[44px] text-[44px] text-center text-white w-full">
                  {stat.value}
                </p>
              </div>
              <div className="flex flex-col items-center relative shrink-0 w-full">
                <p className="font-sans font-semibold h-[16px] flex items-center justify-center leading-[20px] text-[14px] text-[#a0a7b8] text-center w-full">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
