import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { CustomWebsiteBody } from "@/components/sections/services/CustomWebsiteBody";
import { CustomWebsiteFaq } from "@/components/sections/services/CustomWebsiteFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Custom Website Design Services — WellsGroup",
  description:
    "WellsGroup designs, builds, and operates websites as scalable digital systems that strengthen your brand, improve visibility, and drive measurable results.",
};

/**
 * Custom Website Design Services page (Figma node 646:7905).
 *
 * Composition follows the same canonical sub-service shell as the
 * branding-services page:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   CustomWebsiteBody → CustomWebsiteFaq → NewsletterCta → Footer.
 *
 * `CustomWebsiteBody` bundles the four middle Figma panels (light
 * Why-Need + Templates-vs-Custom; dark 4-stat row + 4-step Process;
 * light 12-card services grid; dark Why-Choose 6-card grid) — see
 * that file for the per-section spec.
 *
 * Hero copy is verbatim from Figma; the title is split into 3 lines
 * so it fits the project-wide 56px hero size rather than Figma's 72px.
 */
export default function CustomWebsiteDesignServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/custom-website-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Custom Website Design"
            titleLines={[
              "Stand Out With a",
              "Custom Website",
              "Engineered for Growth",
            ]}
            description="We design, build, and operate websites as scalable digital systems that strengthen your brand, improve visibility, and drive measurable results."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <CustomWebsiteBody />
        <CustomWebsiteFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
