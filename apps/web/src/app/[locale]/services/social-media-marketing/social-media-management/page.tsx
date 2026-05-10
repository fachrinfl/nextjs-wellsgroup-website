import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SmmManagementBody } from "@/components/sections/services/SmmManagementBody";
import { SmmManagementFaq } from "@/components/sections/services/SmmManagementFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Social Media Management — WellsGroup",
  description:
    "Achieve measurable growth with WellsGroup's social media management — combining organic engagement and paid strategies to deliver profitable outcomes across the platforms that matter most to your audience.",
};

export default function SocialMediaManagementPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/smm-mgmt-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Social Media Management"
            titleLines={[
              "Drive Lucrative Results",
              "on the Right Channels",
            ]}
            description="Achieve measurable growth with WellsGroup’s social media management — combining organic engagement and paid strategies to deliver profitable outcomes across the platforms that matter most to your audience."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SmmManagementBody />
        <SmmManagementFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
