import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { FranchiseSeoBody } from "@/components/sections/services/FranchiseSeoBody";
import { FranchiseSeoFaq } from "@/components/sections/services/FranchiseSeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Franchise SEO — WellsGroup",
  description:
    "Empower your franchise to achieve sustainable growth by unifying brand identity, strengthening local visibility, and driving measurable results across every location.",
};

export default function FranchiseSeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/franchise-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Franchise Search Engine Optimization"
            titleLines={[
              "Ensure Brand Consistency",
              "and Success Across",
              "Multiple Locations",
            ]}
            description="Empower your franchise to achieve sustainable growth by unifying brand identity, strengthening local visibility, and driving measurable results across every location."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <FranchiseSeoBody />
        <FranchiseSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
