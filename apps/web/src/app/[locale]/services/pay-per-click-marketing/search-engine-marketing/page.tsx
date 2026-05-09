import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SemBody } from "@/components/sections/services/SemBody";
import { SemFaq } from "@/components/sections/services/SemFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Search Engine Marketing — WellsGroup",
  description:
    "Accelerate growth with WellsGroup's SEM campaigns designed to maximize visibility, capture high-intent audiences, and convert clicks into measurable business outcomes.",
};

export default function SearchEngineMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/sem-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Search Engine Marketing"
            titleLines={[
              "Dominate Search Results",
              "With Conversion‑Focused",
              "Ads",
            ]}
            description="Accelerate growth with WellsGroup’s SEM campaigns designed to maximize visibility, capture high‑intent audiences, and convert clicks into measurable business outcomes."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SemBody />
        <SemFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
