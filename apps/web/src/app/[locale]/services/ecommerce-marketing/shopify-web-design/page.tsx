import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { ShopifyWebDesignBody } from "@/components/sections/services/ShopifyWebDesignBody";
import { ShopifyWebDesignFaq } from "@/components/sections/services/ShopifyWebDesignFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Shopify Web Design — WellsGroup",
  description:
    "WellsGroup designs Shopify stores that captivate visitors with seamless navigation, compelling visuals, and optimized functionality — ensuring every interaction builds engagement, strengthens trust, and drives higher conversions for sustainable eCommerce growth.",
};

export default function ShopifyWebDesignPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/shopify-design-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Shopify WebSITE Design"
            titleLines={[
              "Create Online Shopping Experiences",
              "That Engage and Convert",
            ]}
            description="WellsGroup designs Shopify stores that captivate visitors with seamless navigation, compelling visuals, and optimized functionality — ensuring every interaction builds engagement, strengthens trust, and drives higher conversions for sustainable eCommerce growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <ShopifyWebDesignBody />
        <ShopifyWebDesignFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
