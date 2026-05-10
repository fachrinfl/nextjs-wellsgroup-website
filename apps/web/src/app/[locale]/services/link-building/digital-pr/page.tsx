import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { DigitalPrBody } from "@/components/sections/services/DigitalPrBody";
import { DigitalPrFaq } from "@/components/sections/services/DigitalPrFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Digital PR — WellsGroup",
  description:
    "WellsGroup helps your brand secure high-authority media coverage, build lasting credibility, and drive measurable SEO growth through ethical, data-driven digital PR strategies.",
};

export default function DigitalPrPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/digital-pr-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Digital public relations Services"
            titleLines={[
              "Your Gateway To Greater",
              "Online Visibility And Brand Recognition",
            ]}
            description="WellsGroup helps your brand secure high‑authority media coverage, build lasting credibility, and drive measurable SEO growth through ethical, data‑driven digital PR strategies."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <DigitalPrBody />
        <DigitalPrFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
