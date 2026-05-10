import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EcommerceWebDesignBody } from "@/components/sections/services/EcommerceWebDesignBody";
import { EcommerceWebDesignFaq } from "@/components/sections/services/EcommerceWebDesignFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "eCommerce Website Design — WellsGroup",
  description:
    "WellsGroup transforms every customer interaction into measurable growth by combining persuasive design, optimized funnels, and data-driven strategies — ensuring that every click on your store leads to higher conversions and sustainable sales.",
};

export default function EcommerceWebsiteDesignPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ecommerce-design-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="eCommerce Website Design"
            titleLines={[
              "Converting Clicks",
              "Into Sales",
            ]}
            description="WellsGroup transforms every customer interaction into measurable growth by combining persuasive design, optimized funnels, and data‑driven strategies — ensuring that every click on your store leads to higher conversions and sustainable sales."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EcommerceWebDesignBody />
        <EcommerceWebDesignFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
