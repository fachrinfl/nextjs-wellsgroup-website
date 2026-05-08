import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { CrossIndustryCapability } from "@/components/sections/about/CrossIndustryCapability";
import { IndustriesHero } from "@/components/sections/about/IndustriesHero";
import { KeySectors } from "@/components/sections/about/KeySectors";
import { UnifiedEcosystem } from "@/components/sections/about/UnifiedEcosystem";

export const metadata = {
  title: "Industries We Support — WellsGroup",
  description:
    "WellsGroup engineers industry-specific systems for transportation, SaaS, media, professional services, and education — built for reliability, security, and complex workflow automation.",
};

export default function IndustriesWeSupportPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/how-we-operate-bg.mp4">
          <Navbar />
          <IndustriesHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <UnifiedEcosystem />
        <KeySectors />
        <CrossIndustryCapability />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
