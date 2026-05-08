import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { BrandingBody } from "@/components/sections/services/BrandingBody";
import { BrandingFaq } from "@/components/sections/services/BrandingFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Branding Services — WellsGroup",
  description:
    "Branding as an operational system: WellsGroup builds unified, scalable brand identities that integrate messaging, design, and digital infrastructure for sustained brand growth.",
};

/**
 * Branding Services page (Figma node 612:22653).
 *
 * Composition mirrors the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + Hero) → PartnerStrip → BrandingBody →
 *   BrandingFaq → NewsletterCta → Footer.
 *
 * `BrandingBody` bundles the five middle Figma sections (First
 * Impressions / Branding deep-dive / Why-and-Process / 9-card grid /
 * Why-Choose 6-card grid) — see that file for the per-section spec.
 *
 * Hero copy is verbatim from Figma; the title is split into 3 lines so
 * it fits the project-wide 56px hero size rather than Figma's 72px.
 * Two description paragraphs are passed via the new array form of the
 * shared `SubServiceHero` `description` prop.
 */
export default function BrandingServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/branding-services-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Branding Services"
            titleLines={[
              "Craft a Unified,",
              "Scalable Brand Identity",
              "That Operates & Endures",
            ]}
            description={[
              "Your brand is not just a visual identity. It is a system that defines how your business is perceived, understood, and trusted across every interaction. At WellsGroup, we approach branding as a structured system—designed to ensure consistency, clarity, and long-term adaptability as your business grows.",
            ]}
            ctaLabel="Discuss My Branding Needs"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <BrandingBody />
        <BrandingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
