import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { LongTermVisionContent } from "@/components/sections/about/LongTermVisionContent";
import { LongTermVisionHero } from "@/components/sections/about/LongTermVisionHero";

export const metadata = {
  title: "Long-Term Vision — WellsGroup",
  description:
    "WellsGroup's long-term vision: building durable technology organizations through scalable platforms, reusable frameworks, and automation-first operations.",
};

export default function LongTermVisionPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/how-we-operate-bg.mp4">
          <Navbar />
          <LongTermVisionHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        {/* Strategic Objectives + CEO Message + Partnerships Built for
            Decades + Ready to Transform are all rendered as a single
            unified `bg-[#fbfbfb] rounded-[64px]` panel per Figma node
            605:7630, NOT 4 separate sections. */}
        <LongTermVisionContent />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
