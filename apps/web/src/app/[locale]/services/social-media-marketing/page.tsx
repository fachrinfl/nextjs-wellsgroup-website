import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SmmBody } from "@/components/sections/services/SmmBody";
import { SmmFaq } from "@/components/sections/services/SmmFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Social Media Marketing — WellsGroup",
  description:
    "Amplify your presence with WellsGroup's social media marketing solutions — delivering authentic storytelling, platform-specific strategies, and measurable engagement.",
};

export default function SocialMediaMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/smm-bg.mp4">
          <Navbar />
          <SubServiceHero
            titleLines={[
              "Social Media Marketing –",
              "Share Your Brand Story",
              "Online",
            ]}
            description="Amplify your presence with WellsGroup’s social media marketing solutions — delivering authentic storytelling, platform‑specific strategies, and measurable engagement that connect your brand with the right audience across every digital channel."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SmmBody />
        <SmmFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
