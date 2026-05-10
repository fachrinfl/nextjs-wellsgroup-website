import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { ShopifySeoBody } from "@/components/sections/services/ShopifySeoBody";
import { ShopifySeoFaq } from "@/components/sections/services/ShopifySeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Shopify SEO — WellsGroup",
  description:
    "WellsGroup empowers your Shopify store to grow beyond borders by implementing data-driven SEO strategies, optimized content, and technical enhancements — ensuring your brand reaches a wider audience, attracts qualified traffic, and converts more visitors into loyal customers.",
};

export default function ShopifySeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/shopify-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Shopify SEO"
            titleLines={[
              "Scale Your eCommerce Business",
              "and Reach a Wider Audience",
            ]}
            description="WellsGroup empowers your Shopify store to grow beyond borders by implementing data‑driven SEO strategies, optimized content, and technical enhancements — ensuring your brand reaches a wider audience, attracts qualified traffic, and converts more visitors into loyal customers."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <ShopifySeoBody />
        <ShopifySeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
