import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";
import { AiBrandLogoStrip } from "@/components/sections/services/AiBrandLogoStrip";
import { AiLlmVisibilityTrackingBody } from "@/components/sections/services/AiLlmVisibilityTrackingBody";
import { AiLlmVisibilityTrackingFaq } from "@/components/sections/services/AiLlmVisibilityTrackingFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "AI & LLM Visibility Tracking — WellsGroup",
  description:
    "Track how your brand appears in AI search engines and large language models with WellsGroup's OmniSEO® platform — actionable, real-time insights across every major AI engine.",
};

export default function AiLlmVisibilityTrackingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ai-tracking-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="AI & LLM Visibility Tracking"
            titleLines={[
              "Technology To Track Your",
              "Brand In AI Results",
            ]}
            description="With WellsGroup’s OmniSEO® platform, you gain actionable, real‑time insights into your brand’s visibility across every major AI search engine — from Google AI Overviews to ChatGPT and beyond. Benchmark performance, monitor visibility changes, and connect AI mentions to real business outcomes — all in one intuitive platform."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <AiBrandLogoStrip />
        <AiLlmVisibilityTrackingBody />
        <AiLlmVisibilityTrackingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
