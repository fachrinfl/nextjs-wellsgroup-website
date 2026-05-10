import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EcommerceBody } from "@/components/sections/services/EcommerceBody";
import { EcommerceFaq } from "@/components/sections/services/EcommerceFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "eCommerce Marketing — WellsGroup",
  description:
    "WellsGroup helps your brand transform casual browsers into loyal, paying customers by combining data-driven eCommerce strategies, persuasive content, and seamless user experiences — ensuring every visitor journey leads to measurable growth, stronger conversions, and sustainable online sales.",
};

export default function EcommerceMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ecommerce-bg.mp4">
          <Navbar />
          <SubServiceHero
            titleLines={[
              "Convert Shoppers Into",
              "Paying Customers",
            ]}
            description="WellsGroup helps your brand transform casual browsers into loyal, paying customers by combining data‑driven eCommerce strategies, persuasive content, and seamless user experiences — ensuring every visitor journey leads to measurable growth, stronger conversions, and sustainable online sales."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EcommerceBody />
        <EcommerceFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
