import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { XAdsBody } from "@/components/sections/services/XAdsBody";
import { XAdsFaq } from "@/components/sections/services/XAdsFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Twitter (X) Advertising — WellsGroup",
  description:
    "WellsGroup empowers your brand to reach niche demographics and expand into global markets — delivering cost-efficient Twitter advertising campaigns that spark conversations, drive engagement, and generate measurable ROI.",
};

export default function TwitterXAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/x-ads-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Twitter (X) Advertising"
            titleLines={[
              "Target Niche Audiences And",
              "Global Markets Efficiently",
            ]}
            description="WellsGroup empowers your brand to reach niche demographics and expand into global markets — delivering cost‑efficient Twitter advertising campaigns that spark conversations, drive engagement, and generate measurable ROI."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <XAdsBody />
        <XAdsFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
