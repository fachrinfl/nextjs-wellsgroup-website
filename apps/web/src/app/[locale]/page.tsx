import { HeroFrame } from "@/components/HeroFrame";
import { AiSeoAgency } from "@/components/sections/AiSeoAgency";
import { BicycleAuditToOperation } from "@/components/sections/BicycleAuditToOperation";
import { CeoMessage } from "@/components/sections/CeoMessage";
import { CrossServiceEcosystem } from "@/components/sections/CrossServiceEcosystem";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { OperationalExcellence } from "@/components/sections/OperationalExcellence";
import { OwnershipOverDelivery } from "@/components/sections/OwnershipOverDelivery";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { ProvenSystems } from "@/components/sections/ProvenSystems";
import { RevenueEngineFunnel } from "@/components/sections/RevenueEngineFunnel";
import { SystemsWeCommand } from "@/components/sections/SystemsWeCommand";
import { TopBar } from "@/components/sections/TopBar";

export default function HomePage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <HeroFrame>
          <Navbar />
          <Hero />
        </HeroFrame>
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <SystemsWeCommand />
        <OperationalExcellence />
        <AiSeoAgency />
        <RevenueEngineFunnel />
        <CrossServiceEcosystem />
        <BicycleAuditToOperation />
        <OwnershipOverDelivery />
        <ProvenSystems />
        <CeoMessage />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
