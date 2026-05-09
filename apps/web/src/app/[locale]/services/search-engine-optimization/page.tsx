import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SeoBody } from "@/components/sections/services/SeoBody";
import { SeoFaq } from "@/components/sections/services/SeoFaq";
import { SeoSubServices } from "@/components/sections/services/SeoSubServices";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Search Engine Optimization — WellsGroup",
  description:
    "WellsGroup builds SEO frameworks that unify technical optimization, content authority, and AI-driven visibility — ensuring your brand is discoverable, competitive, and future-ready.",
};

/**
 * Search Engine Optimization page (Figma node 674:29831).
 *
 * Composition follows the canonical service-page shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   SeoBody → SeoFaq → NewsletterCta → Footer.
 *
 * `SeoBody` bundles four panels: a single light card grouping the
 * Why-Need + Proprietary-Tools sub-blocks (gap-[100px]); a dark Agile
 * Methodology section (4 + 3 cards, the bottom row pinned to 284px);
 * a light 12-card services grid (paragraph-only); and a dark rounded
 * Why-Choose 6-card grid. See that file for per-section spec.
 *
 * 7 verbatim FAQ Q&As pulled from Figma node 259:3624 — first row open
 * by default per the Figma render.
 */
export default function SearchEngineOptimizationPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Search Engine Optimization"
            titleLines={[
              "WellsGroup SEO Systems —",
              "Build Sustainable Visibility",
              "With Measurable Growth",
            ]}
            description="WellsGroup builds SEO frameworks that unify technical optimization, content authority, and AI-driven visibility — ensuring your brand is discoverable, competitive, and future-ready."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SeoBody />
        <SeoSubServices />
        <SeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
