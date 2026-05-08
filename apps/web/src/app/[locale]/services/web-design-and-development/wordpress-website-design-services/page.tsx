import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";
import { WordPressBody } from "@/components/sections/services/WordPressBody";
import { WordPressFaq } from "@/components/sections/services/WordPressFaq";

export const metadata = {
  title: "WordPress Website Design Services — WellsGroup",
  description:
    "WellsGroup builds custom WordPress websites engineered for growth — flexible, scalable, SEO-ready installations that convert clicks into customers.",
};

/**
 * WordPress Website Design Services page (Figma node 646:18175).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   WordPressBody → WordPressFaq → NewsletterCta → Footer.
 *
 * `WordPressBody` bundles the four middle Figma panels (light Why-WP
 * with looping video; dark 4-step Process; light 12-card services
 * grid; dark Why-Choose 6-card grid with white numerals) — see that
 * file for the per-section spec and per-panel notes.
 *
 * Hero copy is verbatim from Figma; the title is split into 3 lines
 * so it fits the project-wide 56px hero size rather than Figma's 72px.
 */
export default function WordPressWebsiteDesignServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/wordpress-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="WordPress Website Design"
            titleLines={[
              "Custom WordPress",
              "Websites Engineered",
              "for Growth",
            ]}
            description="Your website is more than a brochure—it's your storefront, salesperson, and brand ambassador. WellsGroup builds WordPress websites that convert clicks into customers."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <WordPressBody />
        <WordPressFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
