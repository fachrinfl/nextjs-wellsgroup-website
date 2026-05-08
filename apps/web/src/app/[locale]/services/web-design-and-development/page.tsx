import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { WebDesignBody } from "@/components/sections/services/WebDesignBody";
import { WebDesignFaq } from "@/components/sections/services/WebDesignFaq";
import { WebDesignHero } from "@/components/sections/services/WebDesignHero";
import { WebDesignSubServices } from "@/components/sections/services/WebDesignSubServices";

export const metadata = {
  title: "Web Design & Development — WellsGroup",
  description:
    "WellsGroup designs and builds websites that function as reliable digital infrastructure: high-performance architecture, long-term maintainability, and integration with the systems your business already runs on.",
};

export default function WebDesignAndDevelopmentPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/web-design-difference.mp4">
          <Navbar />
          <WebDesignHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <WebDesignBody />
        <WebDesignSubServices />
        <WebDesignFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
