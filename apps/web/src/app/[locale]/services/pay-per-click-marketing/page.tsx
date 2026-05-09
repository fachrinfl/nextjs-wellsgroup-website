import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { PpcMarketingBody } from "@/components/sections/services/PpcMarketingBody";
import { PpcMarketingFaq } from "@/components/sections/services/PpcMarketingFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Pay-Per-Click Marketing — WellsGroup",
  description:
    "Accelerate growth with WellsGroup's data-driven PPC campaigns that deliver instant visibility, attract qualified leads, and maximize ROI across multiple digital platforms.",
};

/**
 * Pay-Per-Click Marketing parent service page (Figma node 737:34431).
 *
 * Composition follows the canonical service-page shell, with the
 * page-specific hero (no eyebrow) and the bundled body containing 4
 * stacked panels (Light A — 4 sub-blocks; Dark B — 3 sub-blocks; Light
 * Services — 12 cards; Dark Why-Choose — 6 numbered cards).
 *
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   PpcMarketingBody → PpcMarketingFaq → NewsletterCta → Footer.
 */
export default function PayPerClickMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ppc-bg.mp4">
          <Navbar />
          <SubServiceHero
            titleLines={[
              "Strong Brand Exposure",
              "And Helps Attract More",
              "Qualified Leads.",
            ]}
            description="Accelerate growth with WellsGroup’s data‑driven PPC campaigns that deliver instant visibility, attract qualified leads, and maximize ROI across multiple digital platforms."
            ctaLabel="Book a System Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <PpcMarketingBody />
        <PpcMarketingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
