import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { LinkBuildingBody } from "@/components/sections/services/LinkBuildingBody";
import { LinkBuildingFaq } from "@/components/sections/services/LinkBuildingFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Link Building Services — WellsGroup",
  description:
    "WellsGroup empowers your brand to climb search results with ethical, authority-driven link building strategies — strengthening domain credibility, driving organic traffic, and delivering measurable SEO growth.",
};

export default function LinkBuildingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/link-building-bg.mp4">
          <Navbar />
          <SubServiceHero
            titleLines={[
              "Link Building Services –",
              "Unlock Higher Rankings",
            ]}
            description="WellsGroup empowers your brand to climb search results with ethical, authority‑driven link building strategies — strengthening domain credibility, driving organic traffic, and delivering measurable SEO growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <LinkBuildingBody />
        <LinkBuildingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
