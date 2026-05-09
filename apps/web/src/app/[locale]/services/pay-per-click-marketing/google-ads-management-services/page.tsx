import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { GoogleAdsBody } from "@/components/sections/services/GoogleAdsBody";
import { GoogleAdsFaq } from "@/components/sections/services/GoogleAdsFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Google Ads Management Services — WellsGroup",
  description:
    "Maximize ROI with WellsGroup's Google Ads management services that optimize targeting, reduce acquisition costs, and convert clicks into measurable business growth.",
};

export default function GoogleAdsManagementServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/google-ads-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Google Ads Management"
            titleLines={[
              "Drive Advertising Revenue and",
              "Grow Your Monetization",
              "Potential",
            ]}
            description="Maximize ROI with WellsGroup’s Google Ads management services that optimize targeting, reduce acquisition costs, and convert clicks into measurable business growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <GoogleAdsBody />
        <GoogleAdsFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
