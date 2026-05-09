/**
 * Local Search Engine Optimization body — every Figma section between
 * the PartnerStrip and the FAQ for
 * `/services/search-engine-optimization/local-search-engine-optimization`
 * (Figma node 686:34758). Bundled into a single file the way other
 * service-page bodies are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` with `gap-[100px]`
 *     between THREE stacked sub-blocks:
 *      A1. Why WellsGroup Local SEO Matters — looping video left,
 *          5 title-then-description-INLINE bullets right, black CTA
 *          "Rank Higher In Local Search".
 *      A2. Position Your Brand Where Local Customers Are Searching —
 *          centered intro + 2 comparison cards (gray/dark) with 9
 *          bulleted ranking factors each, black CTA "Get My Free
 *          Proposal".
 *      A3. Why Local SEO Is Vital for Your Business? — 2-column row
 *          (heading left, intro + 3 stat bullets + closing + CTA on
 *          the right). Black CTA "Rank Higher In Local Search".
 *  B. Dark `bg-[#0f0f0f]` flat — WellsGroup Proprietary Local SEO
 *     Tools: 4 numbered cards, gradient CTA "Learn About Our Local
 *     SEO Tools".
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup Local SEO
 *     Services: 12 dark cards in a 3×4 grid, paragraph bodies (no
 *     numbers, no icons). Black CTA "Get My Free Proposal".
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` — Why Choose
 *     WellsGroup Local SEO: 6 numbered cards in 3×2, gradient CTA
 *     "Partner With WellsGroup".
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why WellsGroup Local SEO Matters ==============

const whyMattersBullets: readonly { title: string; description: string }[] = [
  {
    title: "Community Trust",
    description: "Build credibility with accurate listings and reviews.",
  },
  {
    title: "High-Intent Traffic",
    description: "Capture customers actively searching nearby.",
  },
  {
    title: "Google Business Profile Optimization",
    description: "Ensure your brand ranks in the Local 3 Pack.",
  },
  {
    title: "AI Visibility",
    description: "Stay discoverable in AI-driven search environments.",
  },
  {
    title: "Revenue Growth",
    description: "Convert local leads into loyal customers.",
  },
];

function WhyMattersBlock() {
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
          <source src="/videos/why-local-seo.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why WellsGroup Local SEO Matters
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {"Local SEO is the backbone of visibility for SMBs, franchises, and multi-location enterprises. Unlike traditional SEO, which focuses on global reach, WellsGroup Local SEO targets \"near me\" searches and geo-specific queries to put your business in front of the right people at the right time."}
        </p>
        {/* Title-then-description-STACKED bullets — bold title on its
            own line, regular description on the line below it. Icon
            anchored to the title's first line via items-start (no
            top-padding nudge needed because the title's natural
            line-height covers the icon's 20px height). Same pattern as
            the Strategy Framework "WellsGroup Strategy Framework"
            bullets, NOT the inline-with-colon pattern of ADA's
            "Why Matters". */}
        <ul className="flex flex-col gap-[12px] w-full">
          {whyMattersBullets.map((item) => (
            <li key={item.title} className="flex gap-[16px] items-start">
              <div className="block shrink-0 pt-[3px]">
                <GradientCheckIcon />
              </div>
              <div className="flex-1 min-w-px">
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                  {item.title}
                </p>
                <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Rank Higher In Local Search</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Position Your Brand (2 comparison cards) ==============

const rankingFactors = [
  "Google My Business listing",
  "Name, address and phone number (NAP) consistency in local business citations",
  "Domain authority",
  "Quality of local search citations",
  "Click-through rate (CTR) from search results",
  "Keywords",
  "User experience (UX)",
  "Review quality, velocity and diversity",
  "Link signals",
] as const;

const localSeoTactics = [
  "Local business SEO keyword targeting",
  "Google My Business optimization",
  "Local search citations",
  "Online reputation management",
  "Link building",
  "On-page SEO",
  "SEO local landing page optimization",
  "Google local SEO content marketing",
  "AI visibility and structured data optimization",
] as const;

function PositionYourBrandBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[32px] items-center px-[48px] w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          <span className="block">Position Your Brand Where</span>
          <span className="block">Local Customers Are Searching</span>
        </h2>
        <div className="flex flex-col gap-[16px] items-center">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {"Millions of customers are looking for local businesses every day and approximately 84% of prospects require digital capabilities to facilitate brand transactions. Without a robust local business SEO presence, you're missing out on valuable leads, traffic and sales opportunities."}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {"To compete within your service locations, understanding what is local search optimization and how to do local SEO is critical. Let's work together to broaden your understanding of local SEO marketing and position your brand in front of your ideal audience segments."}
          </p>
        </div>
      </div>

      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {/* Card A: gray/blue tertiary surface (the "less attractive"
            side of the comparison). */}
        <article className="bg-[#a0a7b8] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            What are local SEO ranking factors?
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1]">
            Google looks at various local SEO ranking factors to determine your
            search rankings. These include:
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[6px]">
            {rankingFactors.map((item) => (
              <li
                key={item}
                className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1]"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
        {/* Card B: dark surface — the WellsGroup approach. */}
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            How to do local SEO?
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1]">
            Local SEO leverages various local digital marketing tactics to
            rank up your local SEO ranking, including:
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[6px]">
            {localSeoTactics.map((item) => (
              <li
                key={item}
                className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1]"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
    </div>
  );
}

// ============== A3. Why Local SEO Is Vital? ==============

const localSeoStats = [
  "93% of U.S. consumers search for local businesses online.",
  "88% of SEO local mobile searches result in a store visit or phone call within 24 hours.",
  "54% of marketers consider local search to have the most positive impact on their digital marketing efforts.",
] as const;

function WhyVitalBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        <span className="block">Why Local SEO Is Vital for</span>
        <span className="block">Your Business?</span>
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Investing in the best local SEO services could mean the difference
          between a thriving business and a failing establishment.
        </p>
        {/* Single-line semibold stat bullets — no separate description.
            Same uniform-weight pattern as the SEO page's "With WellsGroup
            SEO, you gain" list. */}
        <ul className="flex flex-col gap-[12px] w-full">
          {localSeoStats.map((stat) => (
            <li key={stat} className="flex gap-[16px] items-start w-full">
              <div className="block shrink-0 pt-[3px]">
                <GradientCheckIcon />
              </div>
              <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {stat}
              </p>
            </li>
          ))}
        </ul>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Where does local digital marketing fall in your campaign priorities?
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          No matter if you have one or multiple service locations, our local
          search engine optimization company helps your business achieve
          higher rankings in local SEO search results.
        </p>
        <BlackCtaButton>Rank Higher In Local Search</BlackCtaButton>
      </div>
    </div>
  );
}

function WhyAndPositionAndVitalSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhyMattersBlock />
      <PositionYourBrandBlock />
      <WhyVitalBlock />
    </section>
  );
}

// ============== B. Proprietary Local SEO Tools ==============

const localSeoTools = [
  {
    number: "01",
    title: "WellsScore",
    body: "Local SEO health diagnostic across 150+ factors.",
  },
  {
    number: "02",
    title: "WellsStats",
    body:
      "Dashboard tracking conversions, local content performance, and seasonal trends.",
  },
  {
    number: "03",
    title: "WellsAI",
    body:
      "AI-driven analysis to keep your brand visible in evolving search environments.",
  },
  {
    number: "04",
    title: "WellsLocal",
    body:
      "Pay-for-performance platform for listings, reviews, and reputation management.",
  },
] as const;

function ProprietaryLocalToolsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        {/* Header is LEFT-aligned (per Figma node 686:35611) — H2 sits
            at the same x as the leftmost card below. The cards
            themselves stay centered as a row, and the CTA underneath
            is horizontally centered. */}
        <div className="flex flex-col gap-[24px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
            WellsGroup Proprietary Local SEO Tools
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            We engineer tools that maximize local intent into measurable
            action:
          </p>
        </div>
        <ul className="flex gap-[32px] items-stretch justify-center w-full">
          {localSeoTools.map((tool) => (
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
        <GradientCtaButton>Learn About Our Local SEO Tools</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. WellsGroup Local SEO Services (12 cards) ==============

const localSeoServices = [
  {
    title: "Local SEO Audit",
    body:
      "Comprehensive review of NAP consistency, citations, reviews, and competitor benchmarks to uncover opportunities.",
  },
  {
    title: "Keyword Research & Strategy",
    body:
      "Identify geo-specific search terms that align with your audience and drive targeted traffic.",
  },
  {
    title: "Google Business Profile SEO",
    body:
      "Optimize listings across Google, Bing, and Yahoo Local to secure visibility in the Local 3 Pack.",
  },
  {
    title: "eCommerce Local SEO",
    body:
      "Integrate local optimization with online store conversions to capture nearby shoppers.",
  },
  {
    title: "On-Page Optimization",
    body:
      "Apply local schema markup and best practices to strengthen relevance.",
  },
  {
    title: "Franchise Local SEO",
    body:
      "Ensure brand consistency across multiple service locations while adapting to local markets.",
  },
  {
    title: "Link Building",
    body:
      "Create hyperlocal landing pages, build citations, and launch outreach campaigns.",
  },
  {
    title: "Business Citation Management",
    body:
      "Submit accurate NAP data to niche directories for maximum control of your online presence.",
  },
  {
    title: "Online Reputation Management",
    body:
      "Acquire authentic reviews, manage feedback, and build a credible brand image.",
  },
  {
    title: "Content Writing",
    body:
      "Publish locally relevant blogs and service pages that engage your audience.",
  },
  {
    title: "Conversion Rate Optimization",
    body:
      "Improve mobile usability, service pages, and city pages to maximize conversions.",
  },
  {
    title: "Nextdoor Advertising",
    body: "Build trust and engagement directly within your local community.",
  },
] as const;

function LocalSeoServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Local SEO Services
          </h2>
          <div className="flex flex-col gap-[16px] items-center text-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              Grow Your Online Visibility Within Your Target Locations
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {"At WellsGroup, local SEO isn't just about ranking — it's about building trust within your community and connecting with high-intent customers who are ready to engage. We provide a complete suite of solutions designed to make your brand discoverable, credible, and competitive in every service area."}
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {localSeoServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup Local SEO? ==============

const localSeoWhyChoose = [
  {
    number: "01",
    title: "Affordable Local SEO",
    body: "Packages tailored to your budget and ROI goals.",
  },
  {
    number: "02",
    title: "Human-Driven AI",
    body:
      "AI tools guided by expert consultants who understand local intent.",
  },
  {
    number: "03",
    title: "Transparent Reporting",
    body: "Full visibility into campaign progress and performance.",
  },
  {
    number: "04",
    title: "No Long-Term Contracts",
    body:
      "Flexibility to scale based on results, not restrictive agreements.",
  },
  {
    number: "05",
    title: "Comprehensive Services",
    body: "From listings to content, every touchpoint is covered.",
  },
  {
    number: "06",
    title: "Cross-Industry Experience",
    body: "Proven success across diverse markets and industries.",
  },
] as const;

function WhyChooseLocalSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Local SEO?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {"Systems That Connect Local Intent To Real Growth\nChoosing WellsGroup means choosing a partner that engineers local SEO systems for measurable outcomes, not just temporary rankings."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {localSeoWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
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

export function LocalSeoBody() {
  return (
    <>
      <WhyAndPositionAndVitalSection />
      <ProprietaryLocalToolsSection />
      <LocalSeoServicesSection />
      <WhyChooseLocalSeoSection />
    </>
  );
}
