import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";
import { AiBrandLogoStrip } from "@/components/sections/services/AiBrandLogoStrip";
import { AiSearchVisibilityBody } from "@/components/sections/services/AiSearchVisibilityBody";
import { AiSearchVisibilityFaq } from "@/components/sections/services/AiSearchVisibilityFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "AI & Search Visibility — WellsGroup",
  description:
    "Search is evolving faster than ever. WellsGroup helps your business stay discoverable, trusted, and competitive by aligning your digital presence with generative engines and large language models (LLMs).",
};

/**
 * AI & Search Visibility parent service page (Figma node 898:43613).
 *
 * Composition follows the canonical service-page shell with a custom
 * `AiBrandLogoStrip` replacing the standard `PartnerStrip`:
 *
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → AiBrandLogoStrip →
 *   AiSearchVisibilityBody → AiSearchVisibilityFaq → NewsletterCta →
 *   Footer.
 *
 * Hero has no eyebrow pill (matching the PPC parent pattern); 2-line
 * H1 with U+2013 EN dash + U+2011 non-breaking hyphen preserved.
 */
export default function AiSearchVisibilityPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ai-sv-bg.mp4">
          <Navbar />
          <SubServiceHero
            titleLines={[
              "AI & Search Visibility –",
              "Future‑Proof Your Brand",
            ]}
            description="Search is evolving faster than ever. With AI‑powered platforms like Google SGE, ChatGPT, and Gemini, visibility is no longer defined by keywords alone. WellsGroup helps your business stay discoverable, trusted, and competitive by aligning your digital presence with generative engines and large language models (LLMs)."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <AiBrandLogoStrip />
        <AiSearchVisibilityBody />
        <AiSearchVisibilityFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
