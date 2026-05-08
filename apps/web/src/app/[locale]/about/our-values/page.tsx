import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { OurValuesContent } from "@/components/sections/about/OurValuesContent";
import { OurValuesHero } from "@/components/sections/about/OurValuesHero";

export const metadata = {
  title: "Our Values — WellsGroup",
  description:
    "WellsGroup's engineering and ownership values: execution over theory, long-term thinking, accountability, clarity, and continuous improvement.",
};

export default function OurValuesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/how-we-operate-bg.mp4">
          <Navbar />
          <OurValuesHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        {/* Engineering & Ownership Values + Partner with WellsGroup are
            rendered as a single unified `bg-[#fbfbfb] rounded-[64px]`
            panel per Figma node 605:10251. */}
        <OurValuesContent />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
