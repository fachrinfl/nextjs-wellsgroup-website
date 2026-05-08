import type { Metadata } from "next";
import { isLocale, type Locale, DEFAULT_LOCALE } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  return pageMetadata({
    locale,
    path: "/",
    title:
      locale === "ru"
        ? "WellsGroup — Технологии, которые работают"
        : "WellsGroup — Building Technology That Operates",
    description:
      locale === "ru"
        ? "WellsGroup проектирует и обслуживает единую цифровую инфраструктуру, которая выдерживает производственные нагрузки и поддерживает рост бизнеса."
        : "WellsGroup engineers the structural integrity of your business — building and operating unified digital infrastructure that survives production pressure and thrives under growth.",
  });
}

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
