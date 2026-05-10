import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SmmBrandManagementBody } from "@/components/sections/services/SmmBrandManagementBody";
import { SmmBrandManagementFaq } from "@/components/sections/services/SmmBrandManagementFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Social Media Brand Management — WellsGroup",
  description:
    "Strengthen your brand identity with WellsGroup's social media brand management, delivering consistent messaging, authentic storytelling, and meaningful engagement that builds trust and long-term customer loyalty.",
};

export default function SocialMediaBrandManagementPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/smm-brand-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Social Media Brand Management"
            titleLines={[
              "Establish Your Unique Voice",
              "and Connect With Customers",
            ]}
            description="Strengthen your brand identity with WellsGroup’s social media brand management, delivering consistent messaging, authentic storytelling, and meaningful engagement that builds trust and long‑term customer loyalty."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SmmBrandManagementBody />
        <SmmBrandManagementFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
