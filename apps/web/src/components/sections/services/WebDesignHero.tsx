import { ContactFormCard } from "@/components/ui/ContactFormCard";

/**
 * Services → Web Design & Development hero (Figma node 612:16275).
 * Same shell as the About heroes; CTA label is "Book a Consultation"
 * (single primary button, no secondary "Explore Our Services" arrow).
 */

export function WebDesignHero() {
  return (
    <div className="flex flex-col items-center justify-center overflow-clip pb-[72px] pt-[32px] w-full">
      <div className="flex gap-[64px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px]">
          <div className="flex flex-col gap-[24px] items-start w-full">
            <div className="flex flex-col items-start w-full">
              <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px] w-full">
                <span className="block">Professional Website</span>
                <span className="block">Development</span>
              </h1>
            </div>
            <div className="flex flex-col items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                {`WellsGroup designs and builds websites that function as reliable digital infrastructure. Since our founding in 2022, we have approached website development as an engineering discipline rather than a creative project. For a modern business, a website is often the primary interface for customer interaction, data collection, and service delivery. It must be built to perform under operational pressure and scale alongside the organization. `}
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
