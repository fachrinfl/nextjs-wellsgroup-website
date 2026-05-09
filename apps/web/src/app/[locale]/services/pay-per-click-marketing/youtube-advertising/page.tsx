import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";
import { YoutubeAdvertisingBody } from "@/components/sections/services/YoutubeAdvertisingBody";
import { YoutubeAdvertisingFaq } from "@/components/sections/services/YoutubeAdvertisingFaq";

export const metadata = {
  title: "YouTube Advertising — WellsGroup",
  description:
    "Transform casual viewers into repeat buyers with WellsGroup's YouTube advertising strategies — combining precise targeting, persuasive storytelling, and data-driven optimization.",
};

export default function YoutubeAdvertisingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/youtube-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="YouTube Advertising"
            titleLines={[
              "Turn Viewers Into Loyal",
              "Customers",
            ]}
            description="Transform casual viewers into repeat buyers with WellsGroup’s YouTube advertising strategies — combining precise targeting, persuasive storytelling, and data‑driven optimization to build lasting customer relationships."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <YoutubeAdvertisingBody />
        <YoutubeAdvertisingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
