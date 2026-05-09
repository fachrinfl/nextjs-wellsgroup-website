import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { LocalSeoBody } from "@/components/sections/services/LocalSeoBody";
import { LocalSeoFaq } from "@/components/sections/services/LocalSeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Local Search Engine Optimization — WellsGroup",
  description:
    "WellsGroup builds local SEO systems that connect your brand with high-intent customers in your community — discoverability, credibility, and measurable growth across service areas.",
};

/**
 * Local Search Engine Optimization page (Figma node 686:34758).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   LocalSeoBody → LocalSeoFaq → NewsletterCta → Footer.
 *
 * `LocalSeoBody` bundles four panels: a single light card grouping
 * Why-Matters + Position-Your-Brand (with 2 comparison cards) +
 * Why-Vital sub-blocks (gap-[100px]); a dark Tools row of 4 numbered
 * cards; a light 12-card services grid; a dark rounded Why-Choose 6
 * card grid. See that file for per-section spec.
 *
 * 8 verbatim FAQ Q&As pulled from Figma node 686:36076 with two
 * leftover "Thrive" mentions cleaned to "WellsGroup".
 */
export default function LocalSearchEngineOptimizationPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/local-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Local Search Engine Optimization"
            titleLines={[
              "Grow Your Online",
              "Visibility Within",
              "Your Target Locations",
            ]}
            description="WellsGroup builds local SEO systems that connect your brand with high-intent customers in your community, ensuring discoverability, credibility, and measurable growth across service areas."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <LocalSeoBody />
        <LocalSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
