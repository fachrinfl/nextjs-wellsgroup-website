import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SmmEnterpriseBody } from "@/components/sections/services/SmmEnterpriseBody";
import { SmmEnterpriseFaq } from "@/components/sections/services/SmmEnterpriseFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Enterprise Social Media Marketing — WellsGroup",
  description:
    "WellsGroup delivers scalable enterprise social media solutions — combining organic engagement and paid advertising to maximize visibility, build trust, and drive measurable growth across diverse markets.",
};

export default function EnterpriseSocialMediaMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/enterprise-smm-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Enterprise Social Media Marketing"
            titleLines={[
              "Scale Your Social Media",
              "Impact Enterprise‑Wide",
            ]}
            description="WellsGroup delivers scalable enterprise social media solutions — combining organic engagement and paid advertising to maximize visibility, build trust, and drive measurable growth across diverse markets."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SmmEnterpriseBody />
        <SmmEnterpriseFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
