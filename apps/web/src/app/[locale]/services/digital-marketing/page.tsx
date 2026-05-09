import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { DigitalMarketingBody } from "@/components/sections/services/DigitalMarketingBody";
import { DigitalMarketingFaq } from "@/components/sections/services/DigitalMarketingFaq";
import { DigitalMarketingHero } from "@/components/sections/services/DigitalMarketingHero";
import { DigitalMarketingSubServices } from "@/components/sections/services/DigitalMarketingSubServices";

export const metadata = {
  title: "Digital Marketing — WellsGroup",
  description:
    "WellsGroup engineers digital marketing as a system: SEO, paid media, social, content, email, and CRO with proprietary tools (Score, AI, Stats, Local) that turn complex marketing decisions into measurable growth.",
};

export default function DigitalMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/why-digital-marketing.mp4">
          <Navbar />
          <DigitalMarketingHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <DigitalMarketingBody />
        <DigitalMarketingSubServices />
        <DigitalMarketingFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
