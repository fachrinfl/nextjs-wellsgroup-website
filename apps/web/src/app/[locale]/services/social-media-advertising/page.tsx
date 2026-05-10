import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SmaBody } from "@/components/sections/services/SmaBody";
import { SmaFaq } from "@/components/sections/services/SmaFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Social Media Advertising — WellsGroup",
  description:
    "WellsGroup ensures your brand connects with the right people at the right time — leveraging precision targeting, AI-powered insights, and platform expertise to maximize engagement, conversions, and measurable ROI.",
};

export default function SocialMediaAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/sma-bg.mp4">
          <Navbar />
          <SubServiceHero
            titleLines={[
              "Reach the Right People",
              "at the Right Time",
            ]}
            description="WellsGroup ensures your brand connects with the right people at the right time — leveraging precision targeting, AI‑powered insights, and platform expertise to maximize engagement, conversions, and measurable ROI."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SmaBody />
        <SmaFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
