import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { StrategyDevelopmentBody } from "@/components/sections/services/StrategyDevelopmentBody";
import { StrategyDevelopmentFaq } from "@/components/sections/services/StrategyDevelopmentFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Digital Marketing Strategy Development — WellsGroup",
  description:
    "WellsGroup engineers digital marketing strategies as the operational backbone of your growth — connecting customer discovery to execution, from goal definition through performance monitoring.",
};

/**
 * Digital Marketing → Strategy Development page (Figma node 664:36453).
 *
 * Composition follows the canonical sub-service shell shared with the
 * Web Design sub-services (CustomWebsiteDesignServicesPage etc.):
 *
 *   TopBar → HeroFrame(Navbar + SubServiceHero) → PartnerStrip →
 *   StrategyDevelopmentBody → StrategyDevelopmentFaq →
 *   NewsletterCta → Footer
 *
 * The 4-line title is split for the project-wide 56px hero size — Figma
 * ships the original copy as 4 visual lines and we honour that line break
 * pattern through `titleLines` exactly the way every other sub-service
 * hero does.
 */
export default function StrategyDevelopmentPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/strategy-development-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Digital Marketing Strategy Development"
            titleLines={[
              "Operational Strategy",
              "Engineering for Digital",
              "Marketing Systems",
            ]}
            description="At WellsGroup, strategy is the backbone of your digital infrastructure. We design, build, and operate marketing strategies that connect customer discovery to execution, ensuring measurable growth and long-term scalability."
            ctaLabel="Discuss My Strategy Needs"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <StrategyDevelopmentBody />
        <StrategyDevelopmentFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
