import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { FranchiseBody } from "@/components/sections/services/FranchiseBody";
import { FranchiseFaq } from "@/components/sections/services/FranchiseFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Franchise Digital Marketing — WellsGroup",
  description:
    "WellsGroup designs and operates franchise marketing systems that unify brand voice, ensure compliance, and deliver measurable growth across multiple locations.",
};

/**
 * Franchise Digital Marketing page (Figma node 660:19589).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   FranchiseBody → FranchiseFaq → NewsletterCta → Footer.
 *
 * `FranchiseBody` bundles two panels: a single light card grouping the
 * Why-Matters image+bullets sub-block + the 8-card Services grid (all
 * inside one `rounded-[64px]` shell with `gap-[100px]`); and a dark
 * rounded Why-Choose card. See that file for per-section spec.
 *
 * 8 FAQ Q&As are pulled verbatim from Figma node 660:20945. Q8's
 * question text in Figma is duplicated from Q7 (designer copy/paste
 * oversight) — replaced with the implied corrected question matching
 * the actual answer about KPIs. See FranchiseFaq.tsx for context.
 */
export default function FranchisePage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/franchise-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Franchise Digital Marketing"
            titleLines={[
              "Operational Strategy",
              "Engineering for Franchise",
              "Marketing Systems",
            ]}
            description="WellsGroup designs and operates franchise marketing systems that unify brand voice, ensure compliance, and deliver measurable growth across multiple locations."
            ctaLabel="Discuss My Branding Needs"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <FranchiseBody />
        <FranchiseFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
