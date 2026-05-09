import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EnterpriseBody } from "@/components/sections/services/EnterpriseBody";
import { EnterpriseFaq } from "@/components/sections/services/EnterpriseFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Enterprise Digital Marketing — WellsGroup",
  description:
    "WellsGroup designs, builds, and operates enterprise marketing strategies that connect customer discovery to execution — ensuring measurable growth and long-term scalability.",
};

/**
 * Enterprise Digital Marketing page (Figma node 674:24310).
 *
 * Composition follows the canonical sub-service shell:
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   EnterpriseBody → EnterpriseFaq → NewsletterCta → Footer.
 *
 * `EnterpriseBody` bundles four panels: a light Why-Need image+bullets
 * card, a dark 3-step "What's Included In Your Enterprise Strategy"
 * section, a light Services 8-card grid (2/3/3 layout), and a dark
 * rounded Why-Choose card. See that file for per-section spec and the
 * note about Figma's "Franchise"-typo'd Services heading.
 *
 * 15 FAQ Q&As are pulled verbatim from Figma node 674:25666.
 */
export default function EnterprisePage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/enterprise-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Enterprise Digital Marketing"
            titleLines={[
              "Operational Strategy",
              "Engineering for Digital",
              "Marketing Systems",
            ]}
            description="At WellsGroup, strategy is the backbone of your digital infrastructure. We design, build, and operate marketing strategies that connect customer discovery to execution, ensuring measurable growth and long-term scalability."
            ctaLabel="Discuss My Branding Needs"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EnterpriseBody />
        <EnterpriseFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
