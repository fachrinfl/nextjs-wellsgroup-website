import { ContactPageForm } from "@/components/sections/contact/ContactPageForm";
import { Navbar } from "@/components/sections/Navbar";

/**
 * Contact Us hero — Figma node 831:25517 (frame) + 831:25545 (hero
 * row). Mirrors the rounded-bottom dark frame the service pages use.
 * The frame shell is inlined here so the layered overlays match the
 * sister hero pattern with the page-specific background video.
 *
 * Layered rendering inside the frame (back → front):
 *  1. `bg-[#100a08]` base color (matches the page-wide dark color so
 *     the frame's rounded bottom blends with the section below).
 *  2. Looping background video at `opacity-70`, clipped to the
 *     frame's bottom radius.
 *  3. `bg-[rgba(15,15,15,0.8)]` darkening overlay so the foreground
 *     copy and frosted form card both keep contrast.
 *  4. Foreground content: `<Navbar />` + the hero row.
 */
export function ContactUsHero() {
  return (
    <div className="relative w-full overflow-hidden rounded-bl-[64px] rounded-br-[64px]">
      {/* 1. Base color */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#100a08]" />

      {/* 2. Looping ambient background video, dimmed to opacity-70 to
          match the rest of the site's hero treatment. */}
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover opacity-70 pointer-events-none"
      >
        <source src="/videos/contact-us-bg.mp4" type="video/mp4" />
      </video>

      {/* 3. 80% black darkening overlay so the title, body, and form
          card all read with sufficient contrast against the video
          underneath. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(15,15,15,0.8)] pointer-events-none"
      />

      {/* 4. Foreground content. `relative` opens its own stacking
          context so it always paints above the absolutely-positioned
          background and overlays. */}
      <div className="relative flex flex-col items-center w-full">
        <Navbar />
        <ContactUsHeroSection />
      </div>
    </div>
  );
}

function ContactUsHeroSection() {
  return (
    <div className="flex flex-col items-center pb-[72px] pt-[32px] w-full">
      {/* Same row shape as the service-page heroes (SubServiceHero):
          fixed `w-[720px]` left column + form on the right via its own
          `flex-1 min-w-px`. Differs only in `items-start` (vs
          `items-center` on the service-page heroes) so the title can
          stay top-aligned with the form heading via the `pt-[124px]`
          push on the left column. */}
      <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start shrink-0 w-[720px] pt-[124px]">
          <h1 className="font-display font-extrabold leading-[1.1] text-[56px] text-white tracking-[-1px]">
            <span className="block">Connect with Our</span>
            <span className="block">Operational Team</span>
          </h1>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] max-w-[560px]">
            {
              "At WellsGroup, we don't use a sales queue. When you reach out, your inquiry is reviewed by the technical leads who build and operate our systems. We focus on high-impact partnerships with founders and operators who require reliable, scalable digital infrastructure."
            }
          </p>
        </div>
        <ContactPageForm />
      </div>
    </div>
  );
}
