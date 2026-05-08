import { HeroFrame } from "@/components/HeroFrame";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { OperationalFrameworkHero } from "@/components/sections/about/OperationalFrameworkHero";
import { ReadyToTransform } from "@/components/sections/about/ReadyToTransform";
import { StandardsOfExecution } from "@/components/sections/about/StandardsOfExecution";
import { StrategicPartnership } from "@/components/sections/about/StrategicPartnership";
import { WellsGroupLifecycle } from "@/components/sections/about/WellsGroupLifecycle";

export const metadata = {
  title: "How We Operate — WellsGroup",
  description:
    "WellsGroup's operational framework: the lifecycle, standards, and partnership model that keep your systems running.",
};

export default function HowWeOperatePage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame videoSrc="/videos/how-we-operate-bg.mp4">
          <Navbar />
          <OperationalFrameworkHero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <WellsGroupLifecycle />
        <ReadyToTransform />
        <StandardsOfExecution />
        <StrategicPartnership />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
