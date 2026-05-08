/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";
import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

/**
 * Branding Services body — every Figma section between the hero and
 * the FAQ for `/services/web-design-and-development/branding-services`
 * (Figma node 612:22653). Bundled into a single file the way
 * `WebDesignBody` and `DigitalMarketingBody` are, since the sub-sections
 * only render together on this one page and share local primitives.
 *
 * Sections, top-to-bottom:
 *  A. First Impressions Matter  — dark, 6-item two-col checklist + CTA
 *  B. Light card grouping `bg-[#fbfbfb] rounded-[64px] py-[100px]`
 *     containing three sub-blocks separated by `gap-[100px]`:
 *      B1. What Are Branding Services? — image left + intro + 4-bullet
 *      B2. Branding and Rebranding   — 2 dark cards in a row
 *      B3. When Is the Right Time to Rebrand? — text-left + 4-bullet
 *  C. Dark grouping `gap-[100px]` containing:
 *      C1. Why Your Business Needs Professional Branding Services —
 *          23% gradient stat on the left, 3×2 grid of dark cards right
 *      C2. Our Branding Process — 3 numbered cards
 *  D. Light card `bg-[#fbfbfb] rounded-[64px]` with the 9-card
 *     "Our Branding Process" subjects grid (3×3)
 *  E. Dark rounded card `bg-[#0f0f0f] rounded-[64px]` with the 6
 *     numbered "Why Choose WellsGroup Branding Services?" cards (3×2)
 */

// ----- Section A: First Impressions Matter -------------------------

const firstImpressionsItems = [
  "Struggle to capture attention and stand out among competitors",
  "Lack a unified brand image",
  "Notice a disconnect between your brand and target audience",
  "Find it difficult to convey your brand personality",
  "Can't keep up with the evolving trends without losing your core identity",
  "Struggle to stay relevant in the eyes of customers",
] as const;

function FirstImpressionsSection() {
  // Split into two columns of three for the two-col checklist grid.
  const leftCol = firstImpressionsItems.slice(0, 3);
  const rightCol = firstImpressionsItems.slice(3);
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center overflow-hidden py-[100px] relative w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] relative w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-center text-white">
            First Impressions Matter
          </h2>
          <div className="flex flex-col items-center text-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              Does your brand identity feel outdated, fragmented, or
              disconnected from your vision?
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              If you struggle to:
            </p>
          </div>
        </div>

        <div className="flex gap-[24px] items-start w-full">
          {[leftCol, rightCol].map((col, ci) => (
            <ul
              key={ci}
              className="flex flex-col flex-1 gap-[12px] items-start"
            >
              {col.map((item) => (
                <li
                  key={item}
                  className="flex gap-[16px] items-center w-full"
                >
                  <GradientCheckIcon />
                  <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#f6f4f1]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="flex flex-col gap-[24px] items-center">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {"It's time to invest in WellsGroup Branding Services."}
          </p>
          <GradientCtaButton>Book a System Consultation</GradientCtaButton>
        </div>
      </div>
    </section>
  );
}

// ----- Section B: Light card with 3 sub-blocks ---------------------

const whatAreBrandingBullets = [
  "Stand out with authentic identity",
  "Build cohesive experiences across touchpoints",
  "Connect deeply with audiences",
  "Stay relevant in AI-driven discovery",
] as const;

const whenToRebrandBullets = [
  "Major business pivots or mergers",
  "Outdated or inconsistent identity",
  "Expansion into new markets",
  "Negative perception or lack of differentiation",
] as const;

function WhatAreBrandingServicesBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="bg-[#100a08] h-[400px] flex-1 rounded-bl-[48px] rounded-tr-[48px] overflow-hidden">
        {/* Distinct loop from the hero — uses the second `/temp/`
            futuristic-digital-environment piece (encoded as
            what-are-branding-services.mp4) so the two motion surfaces
            don't read as a duplicated background. */}
        <video
          className="block size-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/branding-services-image.jpg"
          aria-hidden="true"
        >
          <source
            src="/videos/what-are-branding-services.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Are Branding Services?
        </h2>
        <div className="flex flex-col gap-[12px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Branding at WellsGroup goes beyond visuals. We build operational
            brand systems that integrate messaging, design, and digital
            infrastructure.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Our services empower businesses to:
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {whatAreBrandingBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center">
              <GradientCheckIcon />
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

function BrandingAndRebrandingBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          Branding and Rebranding: What You Need To Know
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[120px]">
          Your brand identity is the face of your business. It needs to
          communicate who you are, what you stand for and why customers should
          care. Branding and rebranding are key to getting this right.
        </p>
      </div>

      <div className="flex gap-[48px] items-stretch justify-center w-full">
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Branding
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Branding refers to how you define and present your business to the
            world. It encompasses your logo, color palette, typography,
            messaging, personality and more.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Business branding services provide cohesion across your marketing
            channels and consistency in how you engage with customers. Online
            branding services are, by design, both strategic and creative.
          </p>
        </article>
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Rebranding
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Rebranding your business involves a deliberate effort to redefine
            or refresh your brand identity, often in response to shifts in
            business strategy, market dynamics or various changes in the
            ever-competitive landscape.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Rebranding services may include renaming, changing logos or
            messaging, redesigning websites and replacing branding assets.
          </p>
        </article>
      </div>

      <div className="flex flex-col gap-[24px] items-center px-[80px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Whether establishing a new brand or rebranding a business,
          understanding the nuances of company branding services is crucial.
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          {"Our B2B branding services team is here to help you. Get in touch with our digital rebranding agency today and let's discuss how you can leverage our branding support."}
        </p>
        <BlackCtaButton>Start My Brand Transformation</BlackCtaButton>
      </div>
    </div>
  );
}

function WhenToRebrandBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        When Is the Right Time to Rebrand?
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[12px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Rebranding a business is a significant undertaking that requires
            careful consideration and planning.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"Before embarking on a company rebranding journey, it's crucial to conduct thorough market research, consult key stakeholders and work with a trusted digital rebranding agency to ensure the rebrand aligns with your business goals and effectively communicates your desired message to your audience."}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"Here are several scenarios that may indicate that it's time for you to consider company rebranding:"}
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {whenToRebrandBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center">
              <GradientCheckIcon />
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Evaluate My Brand Readiness</BlackCtaButton>
      </div>
    </div>
  );
}

function BrandingDeepDiveSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhatAreBrandingServicesBlock />
      <BrandingAndRebrandingBlock />
      <WhenToRebrandBlock />
    </section>
  );
}

// ----- Section C: Why Your Business Needs + Process 3 cards --------

type ValuePropCard = {
  title: string;
  body: string;
  iconSrc: string;
};

const valuePropCards: readonly ValuePropCard[] = [
  {
    title: "Standing Out",
    body: "We differentiate your business with strategic design and messaging that highlight your unique strengths.",
    iconSrc: icons.brandingStandingOut,
  },
  {
    title: "Building Cohesion",
    body: "We create a unified identity across platforms, ensuring consistency in visuals, tone, and customer experience.",
    iconSrc: icons.brandingBuildingCohesion,
  },
  {
    title: "Connecting Audiences",
    body: "We craft customer-centric strategies that resonate deeply and foster long-term relationships.",
    iconSrc: icons.brandingConnectingAudiences,
  },
  {
    title: "Boosting Recognition",
    body: "We extend your brand identity across websites, social media, and collateral to strengthen visibility.",
    iconSrc: icons.brandingBoostingRecognition,
  },
  {
    title: "Building Trust",
    body: "We signal professionalism and reliability through polished branding that inspires confidence in customers.",
    iconSrc: icons.brandingBuildingTrust,
  },
  {
    title: "Staying Relevant",
    body: "We adapt to evolving trends while retaining your core essence, keeping your brand fresh and enduring.",
    iconSrc: icons.brandingStayingRelevant,
  },
];

function WhyYourBusinessNeedsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      {/* Left: heading + 23% stat + paragraph (NO CTA — Figma puts the
          CTA under the right-column cards, not under this paragraph). */}
      <div className="flex flex-col gap-[24px] items-start max-w-[672px] w-[384px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          Why Your Business Needs Professional Branding Services
        </h2>
        <div className="flex flex-col gap-[4px] items-start">
          <span className="bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] font-display font-extrabold leading-[1.1] text-[72px] text-transparent tracking-[-1px]">
            23%
          </span>
          <span className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
            Revenue Growth
          </span>
        </div>
        {/* Paragraph kept verbatim from Figma — including the run-on
            ending at "by" (truncation in the source design copy). */}
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          According to studies, consistent brand presentation can boost revenue
          by{" "}
          <span className="font-semibold text-white">up to 23%.</span>{" "}
          WellsGroup ensures your brand voice remains strong by
        </p>
      </div>
      {/* Right: 3 rows × 2 cards (6 cards total) + CTA underneath, all
          inside one column with gap-[48px] between the grid and the CTA
          (the spacing wider than the inter-row gap so the button reads
          as a separate element rather than a 4th row). */}
      <div className="flex flex-col flex-1 gap-[48px] items-start">
        <ul className="flex flex-col gap-[24px] w-full">
          {[0, 2, 4].map((rowStart) => (
            <li key={rowStart} className="flex gap-[24px] items-stretch w-full">
              {valuePropCards.slice(rowStart, rowStart + 2).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]"
                >
                  <div className="flex gap-[8px] items-center w-full">
                    <img
                      alt=""
                      aria-hidden="true"
                      src={card.iconSrc}
                      className="block size-[32px] shrink-0"
                    />
                    <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                      {card.title}
                    </h3>
                  </div>
                  <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
                    {card.body}
                  </p>
                </article>
              ))}
            </li>
          ))}
        </ul>
        <GradientCtaButton>Boost My Brand Impact</GradientCtaButton>
      </div>
    </div>
  );
}

const processSteps = [
  {
    number: "01",
    title: "Discovery & Mapping",
    body: "We conduct a deep analysis of your goals, values, and friction points to uncover opportunities and define a clear roadmap.",
  },
  {
    number: "02",
    title: "Production",
    body: "We create cohesive design systems, messaging frameworks, and digital assets that align seamlessly with your brand DNA.",
  },
  {
    number: "03",
    title: "Delivery & Operation",
    body: "We handle technical deployment and provide ongoing optimization, ensuring your brand remains scalable and future-ready.",
  },
] as const;

function OurBrandingProcess3StepsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center px-[80px] w-full">
      <div className="flex flex-col gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Our Branding Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] w-full">
          {"At WellsGroup, branding is not just about design—it's about building an operational system that scales with your business."}
        </p>
      </div>
      <ul className="flex gap-[48px] items-stretch justify-center w-full">
        {processSteps.map((step) => (
          <li key={step.number} className="flex flex-1">
            <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
              <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                {step.number}
              </span>
              <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-white">
                {step.title}
              </h3>
              <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                {step.body}
              </p>
            </article>
          </li>
        ))}
      </ul>
      <GradientCtaButton>Get My Free Proposal</GradientCtaButton>
    </div>
  );
}

function WhyAndProcessSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center overflow-hidden py-[100px] w-full">
      <WhyYourBusinessNeedsBlock />
      <OurBrandingProcess3StepsBlock />
    </section>
  );
}

// ----- Section D: 9-card subjects grid -----------------------------

const processSubjects = [
  {
    title: "Branding Strategy",
    body: "Our branding specialist works closely with you to develop a strategic corporate branding services approach and create a comprehensive implementation plan.",
  },
  {
    title: "Logo & Branding Services",
    body: "Our rebranding agency gets under the hood on all the elements, from font and color selection to custom illustrations and icons, to photography style and everything in between.",
  },
  {
    title: "Website Branding Services",
    body: "Our website branding services focus on creating visually stunning, user-friendly websites aligned with your brand strategy to create an immersive on-brand experience.",
  },
  {
    title: "Rebranding Services",
    body: "Does your current brand identity feel outdated or misaligned? Our rebranding agency handles the rebranding process from audit to implementation to ensure continuity while unveiling your fresh new look.",
  },
  {
    title: "Brand Messaging",
    body: "Our B2B branding services team crafts your tagline, messaging framework, tone of voice, naming and more to effectively articulate your brand story, values and unique selling propositions across channels.",
  },
  {
    title: "Brand Style Guide",
    body: "To maintain a cohesive brand identity, our branding experts develop comprehensive brand guidelines that cover everything from logo usage, typography and color palettes to imagery, graphic elements and tone of voice.",
  },
  {
    title: "eCommerce Branding Services",
    body: "From captivating product displays to secure and efficient transaction processes, our seasoned eCommerce branding services team ensures a seamless brand experience that converts visitors into customers.",
  },
  {
    title: "Custom Collateral Branding Design Services",
    body: "We understand the importance of consistent branding in all physical and digital touchpoints. Our branding agency designs attractive, functional print materials that align seamlessly with your visual identity.",
  },
  {
    title: "Social Media Branding Services",
    body: "Social media is a powerful channel for brand exposure. Our small business branding services team designs on-brand assets and templates for a consistent and impactful social media presence across platforms.",
  },
] as const;

function ProcessSubjectsGridSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            Our Branding Process
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {"At WellsGroup, branding is not just about design—it's about building an operational system that scales with your business."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {processSubjects.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
                >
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
        <BlackCtaButton>Explore Full Branding Solutions</BlackCtaButton>
      </div>
    </section>
  );
}

// ----- Section E: Why Choose WellsGroup 6 numbered cards -----------

const whyChooseCards = [
  {
    number: "01",
    title: "Transparent Partnership",
    body: "Clear timelines, costs, and deliverables with no surprises.",
  },
  {
    number: "02",
    title: "Innovative Approach",
    body: "Ahead of trends and technologies to keep your brand future-ready.",
  },
  {
    number: "03",
    title: "Custom Solutions",
    body: "Tailored strategies that align with your unique objectives.",
  },
  {
    number: "04",
    title: "Expert Specialists",
    body: "Deep expertise in brand engineering and digital operations.",
  },
  {
    number: "05",
    title: "Efficient Management",
    body: "On-budget, on-time delivery without compromising quality.",
  },
  {
    number: "06",
    title: "Cost-Effective Impact",
    body: "High-value branding solutions that maximize ROI within budget constraints.",
  },
] as const;

function WhyChooseWellsGroupSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Branding Services?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Partnering with WellsGroup means working with a team that engineers
            branding as a scalable system, not just a design project.
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {whyChooseCards.slice(rowStart, rowStart + 3).map((card) => (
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

// ----- Composed export ---------------------------------------------

export function BrandingBody() {
  return (
    <>
      <FirstImpressionsSection />
      <BrandingDeepDiveSection />
      <WhyAndProcessSection />
      <ProcessSubjectsGridSection />
      <WhyChooseWellsGroupSection />
    </>
  );
}
