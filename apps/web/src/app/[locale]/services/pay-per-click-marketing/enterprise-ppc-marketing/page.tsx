import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EnterprisePpcBody } from "@/components/sections/services/EnterprisePpcBody";
import { EnterprisePpcFaq } from "@/components/sections/services/EnterprisePpcFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Enterprise PPC Marketing — WellsGroup",
  description:
    "Maximize ROI with WellsGroup's enterprise PPC solutions — delivering scalable campaigns, precise targeting, and measurable results that empower large-scale businesses to compete and grow efficiently.",
};

export default function EnterprisePpcMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/enterprise-ppc-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Enterprise PPC Marketing"
            titleLines={[
              "Optimize Ad Spend For",
              "Large‑Scale Campaigns",
            ]}
            description="Maximize ROI with WellsGroup’s enterprise PPC solutions — delivering scalable campaigns, precise targeting, and measurable results that empower large‑scale businesses to compete and grow efficiently."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EnterprisePpcBody />
        <EnterprisePpcFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
