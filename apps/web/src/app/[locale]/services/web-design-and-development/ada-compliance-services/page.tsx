import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { AdaComplianceBody } from "@/components/sections/services/AdaComplianceBody";
import { AdaComplianceFaq } from "@/components/sections/services/AdaComplianceFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "ADA Compliance Services — WellsGroup",
  description:
    "WellsGroup helps businesses create ADA-compliant websites that are accessible, user-friendly, and future-proof — built around WCAG 2.2 standards.",
};

/**
 * ADA Compliance Services page (Figma node 648:29630).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   AdaComplianceBody → AdaComplianceFaq → NewsletterCta → Footer.
 *
 * `AdaComplianceBody` bundles two panels: a single light card grouping
 * the Why-Matters + WCAG-Approach + Accessibility-Features sub-blocks
 * (all inside one `rounded-[64px]` shell with `gap-[100px]`); and a
 * dark rounded Why-Choose card. See that file for per-section spec.
 *
 * 9 FAQ Q&As are pulled verbatim from the standalone FAQ node
 * 246:13744 — all answers are real copy, not placeholders.
 */
export default function AdaComplianceServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ada-compliance-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="ADA Compliance Services"
            titleLines={[
              "Inclusive Digital",
              "Experiences for",
              "Every User",
            ]}
            description={[
              "More than one billion people worldwide live with a disability that can affect how they interact with digital content. When websites are challenging to navigate, entire audiences may be completely unintentionally excluded from online experiences.",
              "WellsGroup helps businesses create ADA-compliant websites that are accessible, user-friendly, and future-proof.",
            ]}
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <AdaComplianceBody />
        <AdaComplianceFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
