import { Footer } from "@/components/sections/Footer";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { TopBar } from "@/components/sections/TopBar";
import { ContactUsCeoQuote } from "@/components/sections/contact/ContactUsCeoQuote";
import { ContactUsHero } from "@/components/sections/contact/ContactUsHero";
import { ContactUsLocations } from "@/components/sections/contact/ContactUsLocations";

export const metadata = {
  title: "Contact Us — WellsGroup",
  description:
    "Connect with our operational team. WellsGroup focuses on high-impact partnerships with founders and operators who require reliable, scalable digital infrastructure.",
};

/**
 * Contact Us page (Figma node 831:25123).
 *
 * Composition mirrors the rest of the site's shell, except the hero
 * frame is image-backed (not video-backed) so we use the page-specific
 * `<ContactUsHero>` instead of the shared `<HeroFrame>`. The hero
 * already includes the Navbar inside its rounded-bottom card, so the
 * page composition starts at the TopBar and skips a separate header
 * wrapper.
 *
 *   TopBar → ContactUsHero(Navbar + form) → PartnerStrip →
 *   ContactUsLocations → ContactUsCeoQuote → NewsletterCta → Footer.
 */
export default function ContactUsPage() {
  return (
    <div className="bg-[#0f0f0f] flex flex-col items-center w-full min-h-screen">
      <header className="w-full">
        <TopBar />
        <ContactUsHero />
      </header>
      <main className="flex flex-col items-center w-full">
        <PartnerStrip />
        <ContactUsLocations />
        <ContactUsCeoQuote />
        <NewsletterCta />
      </main>
      <Footer />
    </div>
  );
}
