import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { AiSeoBody } from "@/components/sections/services/AiSeoBody";
import { AiSeoFaq } from "@/components/sections/services/AiSeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "AI SEO — WellsGroup",
  description:
    "Empower your brand to thrive in the age of AI-powered search with strategies designed to maximize visibility, build authority, and deliver measurable growth.",
};

/**
 * AI SEO page (Figma node 720:17561).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   AiSeoBody → AiSeoFaq → NewsletterCta → Footer.
 *
 * `AiSeoBody` bundles four panels: a single light card grouping
 * Build-Your-Presence (image+stacked bullets) + GEO-Approach + AI SEO
 * Capabilities (4 horizontal rows with outlined-circle icons); a dark
 * "SEO and GEO" 3-card row; a light 9-card services grid; a dark
 * rounded Why-Choose 6-card grid.
 *
 * 16 verbatim FAQ Q&As pulled from Figma.
 */
export default function AiSeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ai-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="AI Search Engine Optimization"
            titleLines={[
              "Future-Ready",
              "Optimization for",
              "Intelligent Search",
            ]}
            description="Empower your brand to thrive in the age of AI-powered search with strategies designed to maximize visibility, build authority, and deliver measurable growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <AiSeoBody />
        <AiSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
