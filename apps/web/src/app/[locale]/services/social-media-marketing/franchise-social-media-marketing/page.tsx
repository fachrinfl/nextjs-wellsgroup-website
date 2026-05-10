import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { SmmFranchiseBody } from "@/components/sections/services/SmmFranchiseBody";
import { SmmFranchiseFaq } from "@/components/sections/services/SmmFranchiseFaq";
import { SubServiceHero } from "@/components/sections/services/SubServiceHero";

export const metadata = {
  title: "Franchise Social Media Marketing — WellsGroup",
  description:
    "WellsGroup empowers franchises to deliver consistent brand experiences across corporate and local levels — driving authentic engagement, building stronger communities, and achieving measurable growth across every location.",
};

export default function FranchiseSocialMediaMarketingPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/franchise-smm-bg.mp4">
          <Navbar />
          <SubServiceHero
            eyebrow="Franchise Social Media Marketing"
            titleLines={[
              "Build Trust And Engagement",
              "Across Corporate And Local",
            ]}
            description="WellsGroup empowers franchises to deliver consistent brand experiences across corporate and local levels — driving authentic engagement, building stronger communities, and achieving measurable growth across every location."
            ctaLabel="Book a Consultation"
          />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SmmFranchiseBody />
        <SmmFranchiseFaq />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
