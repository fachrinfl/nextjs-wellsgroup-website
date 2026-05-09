import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { EnterpriseSeoAuditBody } from "@/components/sections/services/EnterpriseSeoAuditBody";
import { EnterpriseSeoAuditFaq } from "@/components/sections/services/EnterpriseSeoAuditFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Enterprise SEO Audit — WellsGroup",
  description:
    "Empower your enterprise with comprehensive SEO audits that uncover hidden issues, optimize performance, and deliver data-driven strategies for long-term digital success.",
};

export default function EnterpriseSeoAuditPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/enterprise-seo-audit-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Enterprise Search Engine Optimization Audit"
            titleLines={[
              "Gain Actionable Insights For",
              "Sustained Business Growth",
            ]}
            description="Empower your enterprise with comprehensive SEO audits that uncover hidden issues, optimize performance, and deliver data‑driven strategies for long‑term digital success."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <EnterpriseSeoAuditBody />
        <EnterpriseSeoAuditFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
