/**
 * Digital Marketing → Strategy Development body — every Figma section
 * between the PartnerStrip and the FAQ for
 * `/services/digital-marketing/strategy-development` (Figma node 664:36453).
 *
 * Sections, top-to-bottom (dark → light → dark → light → dark rounded):
 *  A. DARK flat — Why You Need Strategy First
 *      Centered title + lead, "framework helps you:" sub-heading,
 *      6 bullets in two columns with gradient checkmarks, gradient CTA.
 *  B. LIGHT card — WellsGroup Strategy Framework
 *      Two-up: looping video on the left (dual-corner rounded), 5-bullet
 *      capability list + black CTA on the right.
 *  C. DARK flat — Two stacked blocks separated by gap-[100px]:
 *      C1. 6 Key Areas of Focus — left intro col with gradient "6 Key"
 *          word + 3×2 card grid on the right + gradient CTA.
 *      C2. WellsGroup Growth Formula — centered title, 5 numbered cards
 *          in a single row + gradient CTA.
 *  D. LIGHT card — Specialized Strategy Services (12 cards in a 3×4 grid)
 *      + black CTA.
 *  E. DARK rounded card — Why Choose WellsGroup … (6 numbered cards in 3×2)
 *      + gradient CTA.
 *
 * All visual primitives (gradient/black pill CTAs, gradient checkmark) come
 * from `SectionPrimitives` so they stay pixel-identical with the rest of
 * the services pages. Card backgrounds use the canonical
 * `bg-[#333] rounded-[32px] px-[25px] py-[33px]` shape from the existing
 * service-card pattern (DigitalMarketingBody, CustomWebsiteBody).
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A. Why You Need Strategy First ==============

const strategyHelpsBullets = [
  {
    title: "Identify Gaps",
    description: "Detect weaknesses before they impact growth.",
  },
  {
    title: "Expand Reach",
    description: "Target new audiences with precision.",
  },
  {
    title: "Improve Targeting",
    description: "Align campaigns with customer intent.",
  },
  {
    title: "Save Resources",
    description: "Eliminate inefficiencies and reduce costs.",
  },
  {
    title: "Increase Conversions",
    description: "Turn leads into loyal customers.",
  },
  {
    title: "Scale Confidently",
    description: "Grow without losing operational integrity.",
  },
] as const;

function WhyStrategyFirstSection() {
  /*
   * Figma 664:37171.
   *   Outer: bg-[#0f0f0f] py-[100px] (NO horizontal padding).
   *   Inner rail: max-w-[1280px], gap-[32px] (heading-cluster → CTA).
   *   Heading cluster (gap-[16px], items-center):
   *     · H2 "Why You Need Strategy First" — 36/1.2 white center,
   *       Manrope ExtraBold, h-[40px], with the warm-orange + black
   *       two-layer text-shadow used elsewhere on the dark sections.
   *     · Subtitle — fixed w-[720px], 16/1.6 #a0a7b8 center.
   *     · Heading 3 sub-line — 20/28 Manrope ExtraBold #a0a7b8 center,
   *       h-[40px]. (Note: this is a 20px display heading, not a
   *       16px semibold body line.)
   *     · 6 bullets in two columns (each `flex-[1_0_0] flex-col
   *       gap-[12px]`, outer `gap-[24px]`). Row schema is
   *       `flex gap-[16px] items-center` with a 20×20 gradient check
   *       and a single `font-Inter:Semi_Bold` line — title and
   *       description run together separated by a colon, with uniform
   *       weight (no bold/regular split inside the line).
   *   Decorative orb — Figma node 664:37202: linear `bg-gradient-to-r
   *     from-[#d735ff] to-[#008adf] blur-[150px]` 641×287 anchored at
   *     `top-[605px]` (the section's bottom edge). Translated as
   *     `bottom-[-150px]` clipped by the section's `overflow-clip` so
   *     the orb sits behind the content and does not bleed into the
   *     next section (matching MovingBeyondAgencyModel's treatment).
   */
  // Render bullets column-first (Identify/Expand/Improve | Save/Increase/Scale)
  // by splitting the array into two arrays rather than relying on CSS
  // grid auto-flow. Two `flex flex-col` columns map 1:1 to Figma's
  // Frame 71 + Frame 72 children.
  const leftCol = strategyHelpsBullets.slice(0, 3);
  const rightCol = strategyHelpsBullets.slice(3);
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center overflow-clip py-[100px] relative w-full">
      <div className="relative z-10 flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[16px] items-center w-full">
          <div className="flex flex-col items-center w-full">
            <h2
              className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              Why You Need Strategy First
            </h2>
          </div>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-[720px]">
            Jumping straight into campaigns without a clear strategy is one of
            the biggest mistakes businesses make. Nearly half of organizations
            operate without a roadmap, leading to wasted resources, fragmented
            execution, and missed opportunities.
          </p>
          <h3 className="font-display font-extrabold h-[40px] leading-[28px] text-[20px] text-[#a0a7b8] text-center w-full">
            A robust WellsGroup strategy framework helps you:
          </h3>

          <div className="flex gap-[24px] items-start w-full">
            {[leftCol, rightCol].map((col, ci) => (
              <ul
                key={ci}
                className="flex flex-col flex-1 gap-[12px] items-start min-w-px"
              >
                {col.map((bullet) => (
                  <li
                    key={bullet.title}
                    className="flex gap-[16px] items-center w-full"
                  >
                    <div className="block shrink-0">
                      <GradientCheckIcon />
                    </div>
                    {/* Single semibold line per Figma — title and
                        description join with a colon, uniform weight.
                        The visual title-vs-body separation comes from
                        the colon, not from a bold/regular split. */}
                    <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                      {bullet.title}: {bullet.description}
                    </p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <GradientCtaButton>Strengthen Your Strategy</GradientCtaButton>
      </div>

      {/* Decorative gradient orb — same treatment as the
          MovingBeyondAgencyModel section: z-0, behind content, clipped
          by the section's `overflow-clip` so it never bleeds into the
          section below. Figma anchors it at `top-[605px]` on a 606px
          frame (i.e. flush with the section's bottom edge). */}
      <div
        aria-hidden="true"
        className="absolute bg-gradient-to-r blur-[150px] bottom-[-150px] from-[#d735ff] h-[287px] left-1/2 -translate-x-1/2 to-[#008adf] w-[641px] z-0 pointer-events-none"
      />
    </section>
  );
}

// ============== B. WellsGroup Strategy Framework ==============

const frameworkBullets = [
  {
    title: "Goal Definition",
    description: "Establish clear objectives and measurable outcomes.",
  },
  {
    title: "Market Analysis",
    description:
      "Research competitors, audience behavior, and industry benchmarks.",
  },
  {
    title: "Channel Mapping",
    description: "Align SEO, PPC, social, and content into one unified plan.",
  },
  {
    title: "Execution Roadmap",
    description: "Define phases, priorities, and resource allocation.",
  },
  {
    title: "Performance Monitoring",
    description: "Track KPIs, adjust campaigns, and optimize continuously.",
  },
] as const;

function FrameworkSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
        {/* Left: looping video — same dual-corner radius the other sub-services use. */}
        <div className="bg-[#100a08] h-[400px] flex-1 rounded-bl-[48px] rounded-tr-[48px] overflow-hidden">
          <video
            className="block size-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source
              src="/videos/strategy-framework-illustration.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* Right: heading + body + bullet list + CTA */}
        <div className="flex flex-col flex-1 gap-[24px] items-start justify-center">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0a1f44]">
            WellsGroup Strategy Framework
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            We engineer digital marketing strategies as modular systems that
            integrate across your entire business.
          </p>
          {/* Bullets are STACKED (title line + description line), not the
              inline title/description pattern used on the ADA page. Figma
              node 660:17358 separates the two with a `<br>` inside the
              same flex column, so the description always sits directly
              under its title regardless of wrapping. */}
          <ul className="flex flex-col gap-[12px] w-full">
            {frameworkBullets.map((bullet) => (
              <li key={bullet.title} className="flex gap-[16px] items-start">
                <div className="block shrink-0">
                  <GradientCheckIcon />
                </div>
                <div className="flex-1 min-w-px">
                  <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                    {bullet.title}
                  </p>
                  <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
                    {bullet.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== C1. 6 Key Areas of Focus ==============

const keyAreas = [
  {
    title: "Brand & Business",
    description:
      "Assess digital presence, reputation, and competitive position.",
  },
  {
    title: "Content & Engagement",
    description: "Evaluate social, email, and content performance.",
  },
  {
    title: "Internal Team & Partners",
    description: "Measure operational capacity and workflow readiness.",
  },
  {
    title: "Technology Integration",
    description: "Identify gaps in tracking and analytics systems.",
  },
  {
    title: "Lead Sources",
    description: "Map traffic origins and channel effectiveness.",
  },
  {
    title: "Success Measurement",
    description: "Benchmark CLV, lead volume, and conversion rates.",
  },
] as const;

function KeyAreasBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      {/* Left: gradient eyebrow heading + intro */}
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[48px] text-white">
          <span className="block bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] text-transparent">
            6 Key
          </span>
          <span className="block">Areas of Focus</span>
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          To ensure strategies are tailored to your brand, WellsGroup evaluates
          six critical dimensions:
        </p>
      </div>

      {/* Right: 3×2 card grid (2 columns × 3 rows on desktop) */}
      <ul className="grid grid-cols-2 gap-[24px] flex-1">
        {keyAreas.map((area) => (
          <li
            key={area.title}
            className="bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
          >
            <h3 className="font-display font-extrabold leading-[1.3] text-[20px] text-white">
              {area.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
              {area.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============== C2. WellsGroup Growth Formula ==============

const growthFormula = [
  {
    number: "01",
    title: "Strategize",
    description: "Define goals, identify gaps, and set direction.",
  },
  {
    number: "02",
    title: "Attract",
    description: "Use SEO, PPC, and social to draw in ideal segments.",
  },
  {
    number: "03",
    title: "Convert",
    description: "Optimize landing pages, CTAs, and customer-centric content.",
  },
  {
    number: "04",
    title: "Close",
    description:
      "Nurture leads with email, automation, and value propositions.",
  },
  {
    number: "05",
    title: "Delight",
    description:
      "Retain clients with personalized experiences and reputation management.",
  },
] as const;

function GrowthFormulaBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          WellsGroup Growth Formula
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center max-w-[820px]">
          We apply a structured growth formula to ensure strategies deliver
          results across the entire funnel:
        </p>
      </div>
      <ul className="flex gap-[24px] items-stretch w-full">
        {growthFormula.map((step) => (
          <li key={step.number} className="flex flex-1">
            <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
              <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                {step.number}
              </span>
              <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-white">
                {step.title}
              </h3>
              <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                {step.description}
              </p>
            </article>
          </li>
        ))}
      </ul>
      <GradientCtaButton>Choose A Proven Growth Strategy</GradientCtaButton>
    </div>
  );
}

function KeyAreasAndFormulaSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center px-[80px] py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <KeyAreasBlock />
        <GradientCtaButton>Book a Consultation</GradientCtaButton>
      </div>
      <GrowthFormulaBlock />
    </section>
  );
}

// ============== D. Specialized Strategy Services (12 cards in 3×4) ==============

const specializedServices = [
  {
    title: "Website Audit Services",
    description:
      "Comprehensive audits to uncover strengths, weaknesses, and opportunities.",
  },
  {
    title: "SEO Strategy",
    description: "Full on-page and off-page optimization backed by data.",
  },
  {
    title: "Keyword Strategy",
    description: "Research-driven targeting for maximum visibility.",
  },
  {
    title: "Content Strategy",
    description: "Audience-focused content frameworks that drive engagement.",
  },
  {
    title: "PPC Strategy",
    description: "Paid campaigns engineered for immediate ROI.",
  },
  {
    title: "SEM Strategy",
    description: "Integrated SEO + PPC for measurable growth.",
  },
  {
    title: "Amazon Marketing Strategy",
    description: "Dominate marketplaces with tailored branding and PPC.",
  },
  {
    title: "Social Media Strategy",
    description: "B2B and B2C frameworks for cross-channel success.",
  },
  {
    title: "Link Building Strategy",
    description: "Authority-driven backlinks aligned with Google standards.",
  },
  {
    title: "Reputation Management Strategy",
    description: "Protect and rebuild brand trust with proactive monitoring.",
  },
  {
    title: "eCommerce Marketing Plan",
    description: "Shopify, Amazon, and marketplace strategies for growth.",
  },
  {
    title: "Franchise Marketing Strategy",
    description: "Unified enterprise SEO and franchise consistency.",
  },
] as const;

function SpecializedServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            Specialized Strategy Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            WellsGroup provides advanced strategy development across multiple
            domains:
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-[24px] w-full">
          {specializedServices.map((service) => (
            <li key={service.title} className="flex">
              <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
                <h3 className="font-display font-extrabold leading-[1.3] text-[20px] text-white">
                  {service.title}
                </h3>
                <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                  {service.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== E. Why Choose WellsGroup (6 numbered cards in 3×2) ==============

const whyChooseCards = [
  {
    number: "01",
    title: "Data-Driven Solutions",
    description:
      "Every recommendation is backed by analytics, ensuring strategies deliver measurable ROI and long-term impact.",
  },
  {
    number: "02",
    title: "Industry Expertise",
    description:
      "With proven success across SaaS, eCommerce, logistics, and BPO, our team understands the unique challenges of diverse industries.",
  },
  {
    number: "03",
    title: "Flexible Engagement",
    description:
      "No long-term contracts. Our services adapt to your evolving needs, giving you freedom and agility.",
  },
  {
    number: "04",
    title: "Human-Driven AI",
    description:
      "We combine AI insights with strategic human oversight, ensuring smarter decisions and personalized execution.",
  },
  {
    number: "05",
    title: "Cross-Industry Knowledge",
    description:
      "Tailored strategies built from experience across multiple business models, designed to fit your unique context.",
  },
  {
    number: "06",
    title: "Competitive Pricing",
    description:
      "Affordable packages that balance cost efficiency with sustainable growth, maximizing your return on investment.",
  },
] as const;

function WhyChooseSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Digital Marketing Strategy Development?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center max-w-[820px]">
            At WellsGroup, we don&apos;t just deliver marketing services — we
            engineer systems that scale with your business and produce
            measurable results.
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-[24px] w-full">
          {whyChooseCards.map((card) => (
            <li key={card.number} className="flex">
              <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
                <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                  {card.number}
                </span>
                <h3 className="font-display font-extrabold leading-[1.3] text-[20px] text-white">
                  {card.title}
                </h3>
                <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                  {card.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
        <GradientCtaButton>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function StrategyDevelopmentBody() {
  return (
    <>
      <WhyStrategyFirstSection />
      <FrameworkSection />
      <KeyAreasAndFormulaSection />
      <SpecializedServicesSection />
      <WhyChooseSection />
    </>
  );
}
