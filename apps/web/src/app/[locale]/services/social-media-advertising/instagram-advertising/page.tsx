import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { InstagramAdsBody } from "@/components/sections/services/InstagramAdsBody";
import { InstagramAdsFaq } from "@/components/sections/services/InstagramAdsFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Instagram Advertising — WellsGroup",
  description:
    "WellsGroup helps your brand connect with the right audience on Instagram — delivering scroll-stopping ads, measurable engagement, and sustainable growth where it matters most.",
};

export default function InstagramAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ig-ads-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Instagram Advertising"
            titleLines={[
              "Reach Your Audience",
              "Where They Scroll",
            ]}
            description="WellsGroup helps your brand connect with the right audience on Instagram — delivering scroll‑stopping ads, measurable engagement, and sustainable growth where it matters most."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <InstagramAdsBody />
        <InstagramAdsFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
