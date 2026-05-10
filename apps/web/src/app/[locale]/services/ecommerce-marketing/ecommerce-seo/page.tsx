import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EcommerceSeoBody } from "@/components/sections/services/EcommerceSeoBody";
import { EcommerceSeoFaq } from "@/components/sections/services/EcommerceSeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "eCommerce SEO — WellsGroup",
  description:
    "WellsGroup ensures your brand stays visible and accessible across search engines and digital platforms — helping customers effortlessly discover your products or services, improving user experience, and driving consistent growth through data-driven eCommerce SEO strategies.",
};

export default function EcommerceSeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ecommerce-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="eCommerce SEO"
            titleLines={[
              "We Ensure Your Customers Always",
              "Find Your Products or Services",
            ]}
            description="WellsGroup ensures your brand stays visible and accessible across search engines and digital platforms — helping customers effortlessly discover your products or services, improving user experience, and driving consistent growth through data‑driven eCommerce SEO strategies."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EcommerceSeoBody />
        <EcommerceSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
