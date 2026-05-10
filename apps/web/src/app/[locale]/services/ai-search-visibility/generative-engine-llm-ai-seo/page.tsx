import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";
import { AiBrandLogoStrip } from "@/components/sections/services/AiBrandLogoStrip";
import { GenerativeEngineSeoBody } from "@/components/sections/services/GenerativeEngineSeoBody";
import { GenerativeEngineSeoFaq } from "@/components/sections/services/GenerativeEngineSeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Generative Engine SEO — WellsGroup",
  description:
    "WellsGroup helps your business stay visible in AI-powered search by combining generative engine optimization, LLM tracking, and advanced SEO strategies.",
};

export default function GenerativeEngineLlmAiSeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/geo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Generative Engine, LLM & AI SEO"
            titleLines={[
              "Generative Engine SEO –",
              "Unlock Visibility In AI",
              "Search",
            ]}
            description="WellsGroup helps your business stay visible in AI‑powered search by combining generative engine optimization, LLM tracking, and advanced SEO strategies — ensuring your brand earns authority, trust, and qualified leads in the age of intelligent search."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <AiBrandLogoStrip />
        <GenerativeEngineSeoBody />
        <GenerativeEngineSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
