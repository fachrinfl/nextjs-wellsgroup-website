import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { WhatWeBuildContent } from "@/components/sections/about/WhatWeBuildContent";
import { WhatWeBuildHero } from "@/components/sections/about/WhatWeBuildHero";

export const metadata = {
  title: "What We Build — WellsGroup",
  description:
    "WellsGroup engineers integrated digital ecosystems: enterprise web platforms, operational web applications, mobile systems, custom business logic, CRM & ERP infrastructure, automation frameworks, and BPO communication systems.",
};

export default function WhatWeBuildPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/how-we-operate-bg.mp4">
          <Navbar />
          <WhatWeBuildHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        {/* Core Categories intro + 7-row list + The Purpose Behind the
            Build are rendered as a single unified `bg-[#fbfbfb]
            rounded-[64px]` panel per Figma node 610:13933. */}
        <WhatWeBuildContent />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
