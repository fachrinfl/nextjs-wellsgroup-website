import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EcommerceOptimizationBody } from "@/components/sections/services/EcommerceOptimizationBody";
import { EcommerceOptimizationFaq } from "@/components/sections/services/EcommerceOptimizationFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "eCommerce Optimization — WellsGroup",
  description:
    "WellsGroup helps your brand transform casual visitors into loyal, repeat buyers by optimizing every touchpoint of the digital journey — from search visibility and user experience to conversion funnels — ensuring sustainable growth and stronger customer relationships.",
};

export default function EcommerceOptimizationPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ecommerce-opt-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="eCommerce Optimization"
            titleLines={[
              "Engage Online Shoppers and Turn",
              "Them Into Lifetime Customers",
            ]}
            description="WellsGroup helps your brand transform casual visitors into loyal, repeat buyers by optimizing every touchpoint of the digital journey — from search visibility and user experience to conversion funnels — ensuring sustainable growth and stronger customer relationships."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EcommerceOptimizationBody />
        <EcommerceOptimizationFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
