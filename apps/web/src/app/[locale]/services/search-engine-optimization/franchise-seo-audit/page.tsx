import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { FranchiseSeoAuditBody } from "@/components/sections/services/FranchiseSeoAuditBody";
import { FranchiseSeoAuditFaq } from "@/components/sections/services/FranchiseSeoAuditFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Franchise SEO Audit — WellsGroup",
  description:
    "Empower your franchise with comprehensive SEO audit solutions that uncover hidden opportunities, strengthen local visibility, and drive measurable growth across every location.",
};

export default function FranchiseSeoAuditPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/franchise-seo-audit-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Franchise Search Engine Optimization Audit"
            titleLines={[
              "Discover Opportunities To",
              "Outrank The Competition",
            ]}
            description="Empower your franchise with comprehensive SEO audit solutions that uncover hidden opportunities, strengthen local visibility, and drive measurable growth across every location."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <FranchiseSeoAuditBody />
        <FranchiseSeoAuditFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
