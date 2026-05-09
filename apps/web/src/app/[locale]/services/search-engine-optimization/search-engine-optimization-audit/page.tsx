import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SeoAuditBody } from "@/components/sections/services/SeoAuditBody";
import { SeoAuditFaq } from "@/components/sections/services/SeoAuditFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Search Engine Optimization Audit — WellsGroup",
  description:
    "Empower your business with data-driven SEO audits that uncover hidden issues, optimize performance, and deliver measurable growth across every digital touchpoint.",
};

export default function SearchEngineOptimizationAuditPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/seo-audit-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Search Engine Optimization Audit"
            titleLines={[
              "Complete Website Inspection.",
              "Actionable Improvement Plan.",
            ]}
            description={
              "Empower your business with data‑driven SEO audits that uncover hidden issues, optimize performance, and deliver measurable growth across every digital touchpoint."
            }
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SeoAuditBody />
        <SeoAuditFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
