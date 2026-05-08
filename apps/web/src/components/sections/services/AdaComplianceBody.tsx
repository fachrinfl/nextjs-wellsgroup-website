/**
 * ADA Compliance Services body — every Figma section between the hero
 * and the FAQ for `/services/web-design-and-development/ada-compliance-services`
 * (Figma node 648:29630). Bundled into a single file the way the
 * other service-page bodies are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` containing THREE
 *     sub-blocks separated by `gap-[100px]`:
 *      A1. Why Website Accessibility Matters — looping video left,
 *          5 title-then-description bullets right, black CTA
 *      A2. WellsGroup ADA Compliance Approach — long intro paragraph,
 *          WCAG 2.2 line, 3 numbered Level-A/AA/AAA cards, black CTA
 *      A3. WellsGroup Accessibility Features — 8 single-line "Title:
 *          description" bullets in a 2-col grid, black CTA
 *  B. Dark rounded card `bg-[#0f0f0f] rounded-[64px]` with the 6
 *     numbered "Why Choose WellsGroup ADA Compliance Services" cards
 *     (3×2). NOTE: this Why-Choose uses a GRADIENT CTA — unique vs
 *     the other sub-service pages where the Why-Choose CTA is also
 *     gradient but the page often pairs it with a black CTA elsewhere.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why Website Accessibility Matters ==============

const whyAccessibilityBullets: readonly { title: string; body: string }[] = [
  {
    title: "Accessibility for More Users:",
    body:
      "Support individuals with visual, cognitive, motor, or situational limitations.",
  },
  {
    title: "Improved Usability:",
    body: "Clear structure, readable text, and intuitive navigation.",
  },
  {
    title: "Broader Audience Reach:",
    body: "Expand access across devices and demographics.",
  },
  {
    title: "Future-Proofing:",
    body: "Adapt to evolving standards and technologies.",
  },
  {
    title: "Brand Trust:",
    body: "Demonstrate commitment to inclusivity and user experience.",
  },
];

function WhyAccessibilityMattersBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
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
          <source src="/videos/why-accessibility.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why Website Accessibility Matters
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {"Accessibility isn't just compliance — it's about building trust, usability, and inclusivity."}
        </p>
        <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
          Key Points:
        </p>
        {/* Each bullet uses the title-then-description pattern unique
            to this section: bold-ish "Title:" runs into a regular
            description on the same wrapped line, with a 20px gradient
            check anchored to the start of the row. */}
        <ul className="flex flex-col gap-[12px] w-full">
          {whyAccessibilityBullets.map((item) => (
            <li key={item.title} className="flex gap-[16px] items-start">
              <span className="block shrink-0 pt-[3px]">
                <GradientCheckIcon />
              </span>
              <p className="font-sans leading-[1.6] text-[16px] text-[#333]">
                <span className="font-semibold">{item.title}</span>{" "}
                <span className="font-normal">{item.body}</span>
              </p>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Support Inclusive Website Access</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. WellsGroup ADA Compliance Approach ==============

const wcagLevels = [
  {
    number: "01",
    title: "Level A",
    body:
      "Foundational accessibility (text alternatives, keyboard navigation, logical structure).",
  },
  {
    number: "02",
    title: "Level AA",
    body:
      "ADA compliance standard (color contrast, clear labels, consistent navigation, mobile accessibility).",
  },
  {
    number: "03",
    title: "Level AAA",
    body:
      "Advanced accessibility (enhanced timing controls, higher contrast, cognitive support).",
  },
] as const;

function WcagApproachBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup ADA Compliance Approach
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          As digital access becomes an essential part of everyday life,
          organizations are increasingly considering how their websites can
          better support users with different accessibility needs. The
          Americans with Disabilities Act (ADA) is a U.S. civil rights law
          that addresses equal access for individuals with disabilities. While
          the ADA does not define specific technical website standards,
          courts, regulators and organizations often reference the Web Content
          Accessibility Guidelines (WCAG) when evaluating digital
          accessibility considerations. WCAG provides a structured framework
          for improving website usability and accessibility across a wide
          range of digital experiences.
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          We align with{" "}
          <span className="font-bold">WCAG 2.2</span>{" "}
          standards to ensure accessibility across diverse user needs.
        </p>
      </div>
      <ul className="flex gap-[48px] items-stretch justify-center w-full">
        {wcagLevels.map((level) => (
          <li key={level.number} className="flex flex-1">
            <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
              <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                {level.number}
              </span>
              <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                {level.title}
              </h3>
              <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                {level.body}
              </p>
            </article>
          </li>
        ))}
      </ul>
      <BlackCtaButton>Learn About WCAG Compliance</BlackCtaButton>
    </div>
  );
}

// ============== A3. WellsGroup Accessibility Features ==============

const accessibilityFeatures = [
  "Seizure Safety Adjustments: Reduce flashing or rapid visual stimuli.",
  "Visual Adjustments: Control contrast, text size, and link visibility.",
  "Cognitive Support: Reduce distractions and improve focus.",
  "Assistive Technology Support: Improve compatibility with screen readers and AI systems.",
  "Keyboard Navigation: Enable full site navigation without a mouse.",
  "Content Display Controls: Adjust spacing, alignment, and fonts.",
  "Color & Contrast Controls: Improve clarity for low-vision users.",
  "Orientation & Media Controls: Customize audio, image, and layout preferences.",
] as const;

function AccessibilityFeaturesBlock() {
  // Two columns of 4 items each, matching Figma's `flex gap-[12px]` row
  // with two `flex-[1_0_0] gap-[16px]` columns.
  const leftCol = accessibilityFeatures.slice(0, 4);
  const rightCol = accessibilityFeatures.slice(4);
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup Accessibility Features
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Our accessibility solutions integrate seamlessly into your website to
          support diverse audiences.
        </p>
      </div>
      <div className="flex gap-[12px] items-start w-full">
        {[leftCol, rightCol].map((col, ci) => (
          <ul key={ci} className="flex flex-col flex-1 gap-[16px]">
            {col.map((item) => (
              <li
                key={item}
                className="flex gap-[16px] items-start w-full"
              >
                <span className="pt-[3px]">
                  <GradientCheckIcon />
                </span>
                <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <BlackCtaButton>Explore Accessibility Features</BlackCtaButton>
    </div>
  );
}

function WhyAndApproachAndFeaturesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhyAccessibilityMattersBlock />
      <WcagApproachBlock />
      <AccessibilityFeaturesBlock />
    </section>
  );
}

// ============== B. Why Choose WellsGroup ADA Compliance Services ==============

const adaWhyChoose = [
  {
    number: "01",
    title: "Straightforward Implementation",
    body:
      "Quick setup without altering your core site structure, so accessibility features are active in no time.",
  },
  {
    number: "02",
    title: "No Long-Term Contracts",
    body:
      "Flexible yearly pricing that adapts to your needs without locking you into rigid commitments.",
  },
  {
    number: "03",
    title: "Performance-Driven Approach",
    body:
      "Accessibility integrated seamlessly with UX and business objectives, ensuring inclusivity supports growth.",
  },
  {
    number: "04",
    title: "Proprietary Tools",
    body:
      "Actionable insights from WellsGroup Score and Stats dashboards to measure accessibility impact.",
  },
  {
    number: "05",
    title: "AI Search Optimization",
    body:
      "Enhanced visibility in AI-driven search environments, helping accessible content reach more users.",
  },
  {
    number: "06",
    title: "Local Lead Generation",
    body:
      "Accessibility strategies that strengthen local visibility and engagement in your target markets.",
  },
] as const;

function WhyChooseAdaSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup ADA Compliance Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Partnering with WellsGroup means ensuring your website is not only
            compliant but also inclusive, user-friendly, and aligned with your
            business goals.
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {adaWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.number}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
                >
                  <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                    {card.number}
                  </span>
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                    {card.body}
                  </p>
                </article>
              ))}
            </li>
          ))}
        </ul>
        <GradientCtaButton>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function AdaComplianceBody() {
  return (
    <>
      <WhyAndApproachAndFeaturesSection />
      <WhyChooseAdaSection />
    </>
  );
}
