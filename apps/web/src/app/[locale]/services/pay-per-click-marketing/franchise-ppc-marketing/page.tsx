import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { FranchisePpcBody } from "@/components/sections/services/FranchisePpcBody";
import { FranchisePpcFaq } from "@/components/sections/services/FranchisePpcFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Franchise PPC Marketing — WellsGroup",
  description:
    "Drive measurable growth with WellsGroup's franchise PPC solutions — delivering consistent branding, precise targeting, and scalable campaigns across every digital channel.",
};

export default function FranchisePpcMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/franchise-ppc-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Franchise PPC Marketing"
            titleLines={[
              "Reach Your Target",
              "Audience Wherever They",
              "Are on the Web",
            ]}
            description="Drive measurable growth with WellsGroup’s franchise PPC solutions — delivering consistent branding, precise targeting, and scalable campaigns that connect your business with the right customers across every digital channel."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <FranchisePpcBody />
        <FranchisePpcFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
