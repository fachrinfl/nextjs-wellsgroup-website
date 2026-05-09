/**
 * Search Engine Optimization body — every Figma section between the
 * PartnerStrip and the FAQ for `/services/search-engine-optimization`
 * (Figma node 674:29831). Bundled into a single file the way the
 * other service-page bodies are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` containing TWO sub-blocks
 *     separated by `gap-[100px]`:
 *      A1. Why Your Business Needs WellsGroup SEO — looping video left,
 *          intro paragraph + "With WellsGroup SEO, you gain:" lead-in,
 *          4 title→description-inline bullets, black CTA.
 *      A2. WellsGroup Proprietary SEO Tools — 4 numbered cards, black
 *          CTA "Learn About Our SEO Tools".
 *  B. Dark flat `bg-[#0f0f0f]` — WellsGroup Agile SEO Methodology: 7
 *     numbered cards in a 4 + 3 layout. The bottom row uses fixed
 *     `w-[284px]` cards (NOT `w-[395px]` like Hosting/Franchise).
 *     Gradient CTA "Build My 24/7 Lead Machine".
 *  C. Light card — WellsGroup Professional SEO Services: 12 cards in
 *     a 3×4 grid, paragraph-only bodies (no bullets, no numbers). Black
 *     CTA "Get My Free Proposal".
 *  D. Dark rounded — Why Choose WellsGroup SEO Service?: 6 numbered
 *     cards (3×2). Gradient CTA "Partner With WellsGroup".
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why Your Business Needs WellsGroup SEO ==============

const whySeoBullets = [
  "Visibility → Appear in front of high-intent audiences.",
  "Traffic Growth → Consistent organic traffic that compounds over time.",
  "Lead Generation → Qualified leads that convert into revenue.",
  "Future-Proof Systems → AI-driven strategies aligned with Google's evolving algorithms.",
] as const;

function WhySeoBlock() {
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
          <source src="/videos/why-seo.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why Your Business Needs WellsGroup SEO
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {"If your website isn't being found, traffic is declining, or leads are drying up, WellsGroup provides the system you need. SEO is no longer optional — it is the backbone of digital visibility and lead generation."}
        </p>
        <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
          With WellsGroup SEO, you gain:
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {whySeoBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center w-full">
              <div className="block shrink-0">
                <GradientCheckIcon />
              </div>
              <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </p>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Boost My Search Visibility</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. WellsGroup Proprietary SEO Tools ==============

const seoTools = [
  {
    number: "01",
    title: "WellsScore",
    body: "Digital health diagnostic across 150+ factors.",
  },
  {
    number: "02",
    title: "WellsStats",
    body: "Unified dashboard aggregating SEO and marketing data.",
  },
  {
    number: "03",
    title: "WellsAI",
    body: "AI-driven visibility across Google, ChatGPT, Gemini, and LLMs.",
  },
  {
    number: "04",
    title: "WellsLocal",
    body:
      "Pay-for-performance local SEO platform with AI reputation management.",
  },
] as const;

function ProprietaryToolsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup Proprietary SEO Tools
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          We engineer tools that streamline workflows and amplify every
          marketing move.
        </p>
      </div>
      <ul className="flex gap-[32px] items-stretch justify-center w-full">
        {seoTools.map((tool) => (
          <li key={tool.number} className="flex flex-1">
            <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
              <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                {tool.number}
              </span>
              <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                {tool.title}
              </h3>
              <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                {tool.body}
              </p>
            </article>
          </li>
        ))}
      </ul>
      <BlackCtaButton>Learn About Our SEO Tools</BlackCtaButton>
    </div>
  );
}

function WhyAndToolsSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhySeoBlock />
      <ProprietaryToolsBlock />
    </section>
  );
}

// ============== B. WellsGroup Agile SEO Methodology ==============

const agileSteps = [
  {
    number: "01",
    title: "Discover",
    body: "Understand business needs, KPIs, and goals.",
  },
  {
    number: "02",
    title: "Analyze",
    body: "Benchmark competitors, audit site, and assess risks.",
  },
  {
    number: "03",
    title: "Strategize",
    body: "Build a 60-day phased roadmap for execution.",
  },
  {
    number: "04",
    title: "Execute",
    body: "Optimize pages, listings, and outreach campaigns.",
  },
  {
    number: "05",
    title: "Measure",
    body: "Track KPIs, traffic, and conversions in real time.",
  },
  {
    number: "06",
    title: "Report",
    body: "Monthly updates with transparent dashboards.",
  },
  {
    number: "07",
    title: "Adjust",
    body: "Continuous optimization aligned with algorithm shifts.",
  },
] as const;

function MethodologyCard({
  step,
  fixedWidth = false,
}: {
  step: (typeof agileSteps)[number];
  fixedWidth?: boolean;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${
        fixedWidth ? "shrink-0 w-[284px]" : "flex-1"
      }`}
    >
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
  );
}

function MethodologySection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            WellsGroup Agile SEO Methodology
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {"We don't rely on guesswork. WellsGroup applies a proven Agile SEO methodology that ensures clarity, accountability, and continuous improvement."}
          </p>
        </div>
        {/* Row 1 = 4 flex-1 cards (01–04). Row 2 = 3 fixed-width 284px
            cards (05–07) per Figma's exact spec. */}
        <div className="flex flex-col gap-[48px] w-full">
          <div className="flex gap-[48px] items-stretch w-full">
            {agileSteps.slice(0, 4).map((step) => (
              <MethodologyCard key={step.number} step={step} />
            ))}
          </div>
          <div className="flex gap-[48px] items-stretch justify-center w-full">
            {agileSteps.slice(4).map((step) => (
              <MethodologyCard key={step.number} step={step} fixedWidth />
            ))}
          </div>
        </div>
        <GradientCtaButton>Build My 24/7 Lead Machine</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. WellsGroup Professional SEO Services (12 cards) ==============

const seoServices = [
  {
    title: "Keyword Research & Strategy",
    body:
      "Identify high-value search terms aligned with your niche and competitive landscape.",
  },
  {
    title: "Link Building",
    body:
      "Earn white-hat backlinks from trusted domains to strengthen authority.",
  },
  {
    title: "Technical SEO",
    body:
      "Fix site speed, indexing, and crawlability issues for optimal performance.",
  },
  {
    title: "Local SEO",
    body:
      "Optimize Google Business Profile and local visibility to capture high-intent customers.",
  },
  {
    title: "AI SEO",
    body:
      "Strengthen Experience, Expertise, Authority and Trustworthiness (E-E-A-T) signals and maximize visibility in AI-driven search results.",
  },
  {
    title: "On-Page SEO",
    body:
      "Optimize content, headlines, and HTML tags for relevance and trustworthiness.",
  },
  {
    title: "Off-Page SEO",
    body: "Build credibility via social signals, PR, and reputation management.",
  },
  {
    title: "Franchise SEO",
    body:
      "Geo-specific content and multi-location optimization for franchise growth.",
  },
  {
    title: "Shopify SEO",
    body: "Optimize online stores to reduce drop-offs and increase conversions.",
  },
  {
    title: "Amazon SEO",
    body:
      "Product listing optimization and AMS campaigns to capture ready-to-buy customers.",
  },
  {
    title: "eCommerce SEO",
    body: "Mobile, voice, and marketplace integrations to expand reach.",
  },
  {
    title: "Content Writing",
    body:
      "SEO-friendly blogs, product pages, and service copy that engage and convert.",
  },
] as const;

function ProfessionalServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Professional SEO Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            We provide a complete suite of SEO solutions:
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {seoServices.slice(rowStart, rowStart + 3).map((card) => (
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
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup SEO Service? ==============

const seoWhyChoose = [
  {
    number: "01",
    title: "Affordable Pricing",
    body:
      "Performance-driven packages designed for businesses of all sizes.",
  },
  {
    number: "02",
    title: "AI-Driven Optimization",
    body:
      "Stay visible in AI-powered search and large language models.",
  },
  {
    number: "03",
    title: "No Long-Term Commitment",
    body:
      "Scale up or down based on results, not restrictive contracts.",
  },
  {
    number: "04",
    title: "Dedicated SEO Professionals",
    body:
      "A single point of contact who understands your business deeply.",
  },
  {
    number: "05",
    title: "White Hat Strategies",
    body:
      "Ethical SEO aligned with Google standards, ensuring sustainable growth.",
  },
  {
    number: "06",
    title: "Transparent Reporting",
    body: "Full visibility into performance, ROI, and ongoing improvements.",
  },
] as const;

function WhyChooseSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup SEO Service?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {"Systems That Balance Creativity, Analytics, And Long-Term Growth\nChoosing WellsGroup means choosing a partner that engineers SEO systems for measurable outcomes, not just temporary rankings."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {seoWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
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

export function SeoBody() {
  return (
    <>
      <WhyAndToolsSection />
      <MethodologySection />
      <ProfessionalServicesSection />
      <WhyChooseSeoSection />
    </>
  );
}
