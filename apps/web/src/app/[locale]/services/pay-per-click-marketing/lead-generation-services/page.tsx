import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { LeadGenerationBody } from "@/components/sections/services/LeadGenerationBody";
import { LeadGenerationFaq } from "@/components/sections/services/LeadGenerationFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Lead Generation Services — WellsGroup",
  description:
    "Fuel your sales pipeline with WellsGroup's lead generation strategies — combining inbound and outbound campaigns, advanced targeting, and data-driven optimization to deliver qualified prospects.",
};

export default function LeadGenerationServicesPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/lead-gen-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Lead Generation"
            titleLines={[
              "Fill Your Sales Pipeline",
              "With High‑Intent",
              "Prospects",
            ]}
            description="Fuel your sales pipeline with WellsGroup’s lead generation strategies — combining inbound and outbound campaigns, advanced targeting, and data‑driven optimization to deliver qualified prospects ready to convert."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <LeadGenerationBody />
        <LeadGenerationFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
