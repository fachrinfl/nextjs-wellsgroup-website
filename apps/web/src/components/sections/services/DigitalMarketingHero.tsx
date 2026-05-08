import { ContactFormCard } from "@/components/ui/ContactFormCard";

/** Services → Digital Marketing hero (Figma node 648:33025). */

export function DigitalMarketingHero() {
  return (
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start w-full">
              <span className="inline-flex flex-col items-center bg-[rgba(255,255,255,0.1)] px-[16px] py-[8px] rounded-[100px]">
                <span className="font-sans font-medium leading-[15px] text-[10px] text-white tracking-[0.25px] uppercase">
                  Digital Marketing Services
                </span>
              </span>
              <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
                <span className="block">A Strategy-First</span>
                <span className="block">Digital Marketing Agency</span>
                <span className="block">to Grow Your Business</span>
              </h1>
            </div>
            <div className="flex flex-col items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                Grow Your Client Base With Data-Driven and Targeted Strategies. WellsGroup maps your fastest path to growth with custom strategies, deep audits, and channel-by-channel plans designed to increase qualified leads and revenue.
              </p>
            </div>
          </div>

          <div className="flex gap-[16px] items-start pt-[16px] w-full">
            <button
              type="button"
              className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Book a Consultation
              </span>
            </button>
          </div>
        </div>

        <ContactFormCard />
      </div>
    </div>
  );
}
