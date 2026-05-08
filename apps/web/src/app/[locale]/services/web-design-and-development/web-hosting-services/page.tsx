import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";
import { WebHostingBody } from "@/components/sections/services/WebHostingBody";
import { WebHostingFaq } from "@/components/sections/services/WebHostingFaq";

export const metadata = {
  title: "Web Hosting Services — WellsGroup",
  description:
    "WellsGroup provides secure, scalable hosting solutions with 24/7 support, ensuring your website is always live, fast, and protected.",
};

/**
 * Web Hosting Services page (Figma node 647:25760).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   WebHostingBody → WebHostingFaq → NewsletterCta → Footer.
 *
 * `WebHostingBody` bundles four panels: a single light card grouping
 * the Why-Need + Types-of-Hosting + Hosting-Packages sub-blocks (all
 * inside one `rounded-[64px]` shell with `gap-[100px]`); a dark
 * full-bleed Add-Ons section; a light Hosting-Process card; and a
 * dark rounded Why-Choose card. See that file for per-section spec.
 *
 * 14 FAQ Q&As are pulled verbatim from the standalone FAQ node
 * 239:10541 — all answers are real copy, not placeholders.
 */
export default function WebHostingServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/web-hosting-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Website Hosting"
            titleLines={[
              "Lightning-Fast",
              "Hosting Engineered",
              "for Business Growth",
            ]}
            description="WellsGroup provides secure, scalable hosting solutions with 24/7 support, ensuring your website is always live, fast, and protected."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <WebHostingBody />
        <WebHostingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
