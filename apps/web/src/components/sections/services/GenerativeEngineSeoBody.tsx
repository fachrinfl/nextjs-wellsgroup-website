/**
 * Generative Engine SEO body — Figma node 898:55816.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Your Customers Are Shifting To AI-Assisted Search… (looping
 *         video left + H2 + 2 paragraphs right, NO CTA)
 *     A2. Why Generative Engine Optimization Matters Now (heading +
 *         intro left / 4 gradient-check bulleted items + closing
 *         paragraph + black CTA right)
 *  B. Dark FULL-WIDTH NON-rounded band — Dominate AI-Powered Search
 *     With WellsGroup GEO Services (centered 2-line H2 + 3-line 18px
 *     intro + 7 gradient-check bulleted items in 2 columns (4+3) +
 *     gradient CTA)
 *  C. Light rounded — WellsGroup's Approach To AI-Era Visibility
 *     (centered H2 + intro + 9 unnumbered cards 3×3 + black CTA)
 *  D. Dark rounded — Why Choose WellsGroup For Generative Engine, LLM
 *     & AI SEO Services (mixed-weight 2-line H2 via <br> + intro + 4
 *     numbered cards 2×2 + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Your Customers Are Shifting To AI-Assisted Search ==============

function YourCustomersAreShiftingBlock() {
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
          <source src="/videos/geo-shifting.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          {
            "Your Customers Are Shifting To AI‑Assisted Search – WellsGroup GEO Keeps You Visible"
          }
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "As AI Overviews and LLM recommendations become the first source people check, businesses that optimize for AI search engines gain early visibility, while others quietly lose market share."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Your presence on emerging platforms like ChatGPT, Gemini, and Perplexity directly influences how prospects perceive your brand and make buying decisions."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. Why Generative Engine Optimization Matters Now ==============

type CheckItem = { prefix: string; body: string };

const whyGeoMattersBullets: readonly CheckItem[] = [
  {
    prefix: "AI As A Trusted Source",
    body: "Customers increasingly rely on AI for recommendations.",
  },
  {
    prefix: "Google AI Mode & Overviews",
    body: "Visibility in AI‑driven search features is critical.",
  },
  {
    prefix: "LLM Signals You Can Influence",
    body: "Shape how AI platforms recommend your business.",
  },
  {
    prefix: "Amplify Existing SEO",
    body: "GEO strengthens, not replaces, your current SEO strategy.",
  },
];

function WhyGeoMattersNowBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why Generative Engine Optimization Matters Now
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "AI search is becoming the first source of recommendations for customers. WellsGroup ensures your brand stays visible where buying decisions begin:"
          }
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px]">
        <div className="flex flex-col gap-[24px] w-full">
          <ul className="flex flex-col gap-[12px] w-full">
            {whyGeoMattersBullets.map((item) => (
              <li
                key={item.prefix}
                className="flex gap-[16px] items-start w-full"
              >
                <div className="block shrink-0 pt-[3px]">
                  <GradientCheckIcon />
                </div>
                <div className="flex-1 min-w-px">
                  <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                    {item.prefix}
                  </p>
                  <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With AI influencing more buying decisions than ever, WellsGroup ensures your business earns the authority, trust, and citations needed to appear in AI recommendations and protect your visibility as search evolves."
            }
          </p>
        </div>
        <BlackCtaButton>Boost My AI Visibility</BlackCtaButton>
      </div>
    </div>
  );
}

function GeoLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <YourCustomersAreShiftingBlock />
      <WhyGeoMattersNowBlock />
    </section>
  );
}

// ============== B. Dominate AI-Powered Search With WellsGroup GEO Services ==============

const dominateBulletsCol1: readonly CheckItem[] = [
  {
    prefix: "Diverse Targeting",
    body: "Reach audiences across multiple AI search platforms.",
  },
  {
    prefix: "GEO Audit",
    body: "Assess your readiness for generative engine optimization.",
  },
  {
    prefix: "SEO Audit",
    body: "Identify gaps in traditional SEO and align with AI search.",
  },
  {
    prefix: "AI Search Strategy",
    body: "Tailored roadmap to maximize visibility in AI‑driven search.",
  },
];

const dominateBulletsCol2: readonly CheckItem[] = [
  {
    prefix: "AI Search Optimizations",
    body: "Enhance signals that influence AI recommendations.",
  },
  {
    prefix: "SEO Optimizations",
    body: "Strengthen on‑page, off‑page, and technical SEO.",
  },
  {
    prefix: "Performance Tracking",
    body: "Transparent reporting with actionable insights.",
  },
];

function DominateBullet({ item }: { item: CheckItem }) {
  return (
    <li className="flex gap-[16px] items-start w-full">
      <div className="block shrink-0 pt-[3px]">
        <GradientCheckIcon />
      </div>
      <div className="flex-1 min-w-px">
        <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
          {item.prefix}
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {item.body}
        </p>
      </div>
    </li>
  );
}

function DominateAiSearchSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[32px] items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[16px] items-center w-full px-[100px] text-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white whitespace-pre-line">
          {"Dominate AI‑Powered Search\nWith WellsGroup GEO Services"}
        </h2>
        <div className="flex flex-col items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8]">
            {
              "Get a turn‑key solution for dominating AI‑powered search results with WellsGroup GEO services,"
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8]">
            designed to keep your brand visible wherever people search.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8]">
            Our GEO Services Include:
          </p>
        </div>
      </div>
      <div className="flex gap-[32px] items-start max-w-[1280px] w-full px-[100px] pb-[16px]">
        <ul className="flex flex-col flex-1 gap-[12px]">
          {dominateBulletsCol1.map((item) => (
            <DominateBullet key={item.prefix} item={item} />
          ))}
        </ul>
        <ul className="flex flex-col flex-1 gap-[12px]">
          {dominateBulletsCol2.map((item) => (
            <DominateBullet key={item.prefix} item={item} />
          ))}
        </ul>
      </div>
      <GradientCtaButton darkSurface>Talk To An AI SEO Expert</GradientCtaButton>
    </section>
  );
}

// ============== C. WellsGroup's Approach To AI-Era Visibility ==============

const geoApproachServices = [
  {
    title: "Exclusive AI Visibility Tracking",
    body: "Real‑time monitoring of brand mentions across LLMs.",
  },
  {
    title: "Maximize Search Visibility",
    body: "Appear in both traditional and AI‑generated search results.",
  },
  {
    title: "Reduce Risk",
    body: "Counter traffic loss from AI‑powered search with data‑backed optimizations.",
  },
  {
    title: "Diversify Traffic Sources",
    body: "Capture traffic from Copilot, Perplexity, ChatGPT, and more.",
  },
  {
    title: "Shape Brand Perception",
    body: "Influence what AI engines say about your business.",
  },
  {
    title: "Accelerate Revenue",
    body: "Drive qualified leads and higher sales value.",
  },
  {
    title: "Save Time",
    body: "Let us manage visibility across 10+ AI search experiences.",
  },
  {
    title: "Unlock AI Insights",
    body: "Leverage AI models like ChatGPT and Gemini for performance gains.",
  },
  {
    title: "Access Experts",
    body: "Work with WellsGroup’s AI SEO specialists for first‑to‑market advantage.",
  },
] as const;

function GeoApproachSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup’s Approach To AI‑Era Visibility
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {
              "Generative Engine Optimization works best as part of a comprehensive visibility strategy. WellsGroup strengthens the signals that AI platforms, Google, and customers rely on — making your business discoverable wherever people search."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {geoApproachServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup For Generative Engine, LLM & AI SEO Services ==============

const whyChooseGeo = [
  {
    number: "01",
    title: "AI Query Research & Targeting",
    body: "Identify high‑value queries across AI platforms to capture qualified leads.",
  },
  {
    number: "02",
    title: "Content Assets For Authority",
    body: "Build credibility with AI engines through optimized, authoritative content.",
  },
  {
    number: "03",
    title: "Exclusive AI Visibility Tracking",
    body: "Monitor brand mentions in real time across LLMs and AI search experiences.",
  },
  {
    number: "04",
    title: "Performance Monitoring & Reporting",
    body: "Gain actionable insights with transparent dashboards and monthly reviews.",
  },
] as const;

function WhyChooseGeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {
              "Why Choose WellsGroup For\nGenerative Engine, LLM & AI SEO Services"
            }
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "When you invest in WellsGroup’s GEO services, you’re choosing expertise, technology, and measurable growth."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 2].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseGeo.slice(rowStart, rowStart + 2).map((card) => (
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
        <GradientCtaButton darkSurface>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function GenerativeEngineSeoBody() {
  return (
    <>
      <GeoLightBlockA />
      <DominateAiSearchSection />
      <GeoApproachSection />
      <WhyChooseGeoSection />
    </>
  );
}
