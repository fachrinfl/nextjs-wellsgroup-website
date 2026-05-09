import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";
import { TechnicalSeoBody } from "@/components/sections/services/TechnicalSeoBody";
import { TechnicalSeoFaq } from "@/components/sections/services/TechnicalSeoFaq";

export const metadata = {
  title: "Technical SEO — WellsGroup",
  description:
    "WellsGroup ensures your website's technical foundation is engineered for speed, security, and scalability — so search engines can crawl, index, and rank your content without barriers.",
};

/**
 * Technical SEO page (Figma node 722:14760).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   TechnicalSeoBody → TechnicalSeoFaq → NewsletterCta → Footer.
 *
 * `TechnicalSeoBody` bundles four panels: a single light card grouping
 * Remove-Barriers + Why-Tech-Matters sub-blocks (gap-[100px]); a dark
 * Tools row of 4 numbered cards (gradient CTA); a light 9-card services
 * grid (3×3, paragraph-only); and a dark rounded Why-Choose 6-card grid.
 *
 * 15 verbatim FAQ Q&As pulled from Figma node 722:16036.
 */
export default function TechnicalSeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/technical-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Technical Search Engine Optimization"
            titleLines={[
              "Build a Strong Site",
              "Foundation and Rank",
              "Higher in Search Results",
            ]}
            description="WellsGroup ensures your website's technical foundation is engineered for speed, security, and scalability — so search engines can crawl, index, and rank your content without barriers."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <TechnicalSeoBody />
        <TechnicalSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
