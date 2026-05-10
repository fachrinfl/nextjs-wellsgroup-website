import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { LinkedInAdsBody } from "@/components/sections/services/LinkedInAdsBody";
import { LinkedInAdsFaq } from "@/components/sections/services/LinkedInAdsFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "LinkedIn Advertising — WellsGroup",
  description:
    "WellsGroup helps you capture high-value leads on LinkedIn — leveraging advanced targeting, compelling ad creatives, and data-driven optimization to connect with decision-makers, expand your network, and drive measurable business growth.",
};

export default function LinkedInAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/li-ads-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="LinkedIn Advertising"
            titleLines={[
              "Capture High‑Value Leads In",
              "The World’s Largest Professional Network",
            ]}
            description="WellsGroup helps you capture high‑value leads on LinkedIn — leveraging advanced targeting, compelling ad creatives, and data‑driven optimization to connect with decision‑makers, expand your network, and drive measurable business growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <LinkedInAdsBody />
        <LinkedInAdsFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
