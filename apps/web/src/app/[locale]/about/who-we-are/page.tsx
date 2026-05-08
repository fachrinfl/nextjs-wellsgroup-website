import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { MovingBeyondAgencyModel } from "@/components/sections/about/MovingBeyondAgencyModel";
import { WhoWeAreContent } from "@/components/sections/about/WhoWeAreContent";
import { WhoWeAreHero } from "@/components/sections/about/WhoWeAreHero";

export const metadata = {
  title: "Who We Are — WellsGroup",
  description:
    "WellsGroup is a systems-first technology company built to design, engineer, and operate the digital systems that run modern businesses.",
};

export default function WhoWeArePage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/how-we-operate-bg.mp4">
          <Navbar />
          <WhoWeAreHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        {/* Dark 3-column "Moving Beyond" section. Static layout
            (NOT an accordion) per Figma node 609:14523. */}
        <MovingBeyondAgencyModel />
        {/* Built on Operational Experience + Our Role in Your Business
            are rendered as a single unified `bg-[#fbfbfb] rounded-[64px]`
            panel per Figma node 609:14562. */}
        <WhoWeAreContent />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
