import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EcommercePpcBody } from "@/components/sections/services/EcommercePpcBody";
import { EcommercePpcFaq } from "@/components/sections/services/EcommercePpcFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "eCommerce PPC — WellsGroup",
  description:
    "WellsGroup transforms each customer interaction into measurable growth by leveraging precise targeting, optimized ad strategies, and conversion-focused campaigns — ensuring that every click on your store becomes a genuine sales opportunity and drives sustainable revenue for your business.",
};

export default function EcommercePpcPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ecommerce-ppc-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="eCommerce PPC"
            titleLines={[
              "Turn Every Click Into a",
              "Sales Opportunity",
            ]}
            description="WellsGroup transforms each customer interaction into measurable growth by leveraging precise targeting, optimized ad strategies, and conversion‑focused campaigns — ensuring that every click on your store becomes a genuine sales opportunity and drives sustainable revenue for your business."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EcommercePpcBody />
        <EcommercePpcFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
