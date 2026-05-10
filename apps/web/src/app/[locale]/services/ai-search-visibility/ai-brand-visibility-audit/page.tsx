import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { TopBar } from "@/components/sections/TopBar";
import { AiBrandLogoStrip } from "@/components/sections/services/AiBrandLogoStrip";
import { AiBrandVisibilityAuditBody } from "@/components/sections/services/AiBrandVisibilityAuditBody";
import { AiBrandVisibilityAuditFaq } from "@/components/sections/services/AiBrandVisibilityAuditFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "AI Brand Visibility Audit — WellsGroup",
  description:
    "Get answers and become the answer with WellsGroup's AI Brand Visibility Audit services — the all-in-one solution for brands looking to understand, track, and grow their presence across AI experiences.",
};

export default function AiBrandVisibilityAuditPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/ai-audit-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="AI Brand Visibility Audit"
            titleLines={[
              "Visibility Audit –",
              "Discover, Track",
              "& Scale",
            ]}
            description="Get answers — and become the answer — with WellsGroup’s AI Brand Visibility Audit services, the all‑in‑one solution for brands looking to understand, track, and grow their presence across AI experiences, from ChatGPT to Google AI Overviews."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <AiBrandLogoStrip />
        <AiBrandVisibilityAuditBody />
        <AiBrandVisibilityAuditFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
