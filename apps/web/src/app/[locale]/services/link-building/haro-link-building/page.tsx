import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { HaroBody } from "@/components/sections/services/HaroBody";
import { HaroFaq } from "@/components/sections/services/HaroFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "HARO Link Building — WellsGroup",
  description:
    "WellsGroup empowers your brand to earn authentic backlinks from trusted authority sites — strengthening domain authority, boosting search visibility, and driving measurable SEO growth through ethical, white-hat link building strategies.",
};

export default function HaroLinkBuildingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/haro-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="HARO Link Building"
            titleLines={[
              "Build High-Quality Backlinks",
              "From Authority Sites",
            ]}
            description="WellsGroup empowers your brand to earn authentic backlinks from trusted authority sites — strengthening domain authority, boosting search visibility, and driving measurable SEO growth through ethical, white‑hat link building strategies."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <HaroBody />
        <HaroFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
