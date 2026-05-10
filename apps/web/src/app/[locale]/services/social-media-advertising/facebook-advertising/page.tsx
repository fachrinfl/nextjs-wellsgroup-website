import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { FacebookAdsBody } from "@/components/sections/services/FacebookAdsBody";
import { FacebookAdsFaq } from "@/components/sections/services/FacebookAdsFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Facebook Advertising — WellsGroup",
  description:
    "WellsGroup empowers your business to fast-track success on Facebook — leveraging advanced targeting, creative excellence, and data-driven optimization to boost visibility, generate qualified leads, and drive measurable growth.",
};

export default function FacebookAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/fb-ads-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Facebook Advertising"
            titleLines={[
              "Fast‑Track Your Success on the",
              "World’s Leading Social Media Platform",
            ]}
            description="WellsGroup empowers your business to fast‑track success on Facebook — leveraging advanced targeting, creative excellence, and data‑driven optimization to boost visibility, generate qualified leads, and drive measurable growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <FacebookAdsBody />
        <FacebookAdsFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
