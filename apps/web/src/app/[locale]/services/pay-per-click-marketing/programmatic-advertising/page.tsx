import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { ProgrammaticAdvertisingBody } from "@/components/sections/services/ProgrammaticAdvertisingBody";
import { ProgrammaticAdvertisingFaq } from "@/components/sections/services/ProgrammaticAdvertisingFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Programmatic Advertising — WellsGroup",
  description:
    "Maximize ROI with WellsGroup's programmatic advertising — combining AI-powered targeting, real-time optimization, and multi-channel reach to deliver measurable growth.",
};

export default function ProgrammaticAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/programmatic-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Programmatic Advertising"
            titleLines={[
              "Reach Your Target Audience",
              "With Precision and Efficiency",
            ]}
            description="Maximize ROI with WellsGroup’s programmatic advertising — combining AI‑powered targeting, real‑time optimization, and multi‑channel reach to deliver measurable growth with every impression."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <ProgrammaticAdvertisingBody />
        <ProgrammaticAdvertisingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
