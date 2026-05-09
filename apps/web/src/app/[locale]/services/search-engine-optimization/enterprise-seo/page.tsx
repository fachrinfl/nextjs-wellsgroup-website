import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EnterpriseSeoBody } from "@/components/sections/services/EnterpriseSeoBody";
import { EnterpriseSeoFaq } from "@/components/sections/services/EnterpriseSeoFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Enterprise SEO — WellsGroup",
  description:
    "Empower your enterprise to stay ahead with scalable SEO strategies that maximize visibility, strengthen brand authority, and deliver measurable growth.",
};

export default function EnterpriseSeoPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/enterprise-seo-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Enterprise Search Engine Optimization"
            titleLines={[
              "Bigger Businesses Face More Competition —",
              "Don’t Settle for Second Place",
            ]}
            description="Empower your enterprise to stay ahead with scalable SEO strategies that maximize visibility, strengthen brand authority, and deliver measurable growth."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EnterpriseSeoBody />
        <EnterpriseSeoFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
