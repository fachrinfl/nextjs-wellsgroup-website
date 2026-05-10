/**
 * AI & Search Visibility body — Figma node 898:43613.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Why AI & Search Visibility Matters (looping video left + H2
 *         + intro lead + 4 gradient-check bulleted sub-items (bold
 *         label + description body) + black CTA right)
 *     A2. WellsGroup AI & Search Visibility Services (centered intro
 *         + 6 unnumbered cards 2×3 + black CTA)
 *  B. Dark rounded — Why Choose For AI & Search Visibility Services
 *     (centered intro + 5 numbered cards in 3+2 layout + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why AI & Search Visibility Matters ==============

type CheckItem = { prefix: string; body: string };

const whyMattersBullets: readonly CheckItem[] = [
  {
    prefix: "Generative Engine Optimization",
    body: "Position your brand in AI‑driven search results.",
  },
  {
    prefix: "LLM Visibility",
    body: "Ensure your content is surfaced in conversational AI platforms.",
  },
  {
    prefix: "Future‑Ready SEO",
    body: "Adapt strategies to evolving algorithms and AI search behaviors.",
  },
  {
    prefix: "Local SEO Services",
    body: "Strengthen your presence in local AI‑powered search results, driving traffic and conversions from nearby customers.",
  },
];

function WhyAiVisibilityMattersBlock() {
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
          <source src="/videos/ai-sv-why-matters.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <div className="flex flex-col gap-[24px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Why AI & Search Visibility Matters
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "AI search is reshaping how customers interact with brands. WellsGroup ensures your business thrives in this new landscape by focusing on:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {whyMattersBullets.map((item) => (
            <li key={item.prefix} className="flex gap-[16px] items-start w-full">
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
        <BlackCtaButton>Boost My AI Visibility</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. WellsGroup AI & Search Visibility Services ==============

const aiVisibilityServices = [
  {
    title: "Generative Engine, LLM &\nAI SEO",
    body: "Optimize your content for AI‑powered search engines and large language models to ensure discoverability in contextual, conversational results.",
  },
  {
    title: "SEO Services",
    body: "Comprehensive strategies covering on‑page, off‑page, and technical SEO to strengthen rankings and organic visibility.",
  },
  {
    title: "Enterprise SEO Services",
    body: "Scalable solutions for complex websites, aligning enterprise goals with AI search requirements.",
  },
  {
    title: "AI & LLM Visibility Tracking",
    body: "Monitor how your brand appears in AI‑generated answers and track visibility across multiple platforms.",
  },
  {
    title: "AI Brand Visibility Audit",
    body: "Assess your brand’s discoverability in AI search environments, identify gaps, and implement strategies to improve positioning.",
  },
  {
    title: "Local SEO Services",
    body: "Strengthen your presence in local AI‑powered search results, driving traffic and conversions from nearby customers.",
  },
] as const;

function AiVisibilityServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup AI & Search Visibility Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Smart Strategies To Keep Your Brand Discoverable In AI‑Driven Search.
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {aiVisibilityServices.slice(rowStart, rowStart + 3).map((card) => (
              <article
                key={card.title}
                className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
              >
                <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-pre-line">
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
  );
}

function AiSvLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhyAiVisibilityMattersBlock />
      <AiVisibilityServicesBlock />
    </section>
  );
}

// ============== B. Why Choose WellsGroup For AI & Search Visibility Services ==============

const whyChooseAiSv = [
  {
    number: "01",
    title: "AI Search Expertise",
    body: "Deep knowledge of generative engines and LLMs.",
  },
  {
    number: "02",
    title: "Future‑Ready Campaigns",
    body: "Strategies designed to evolve with AI search technology.",
  },
  {
    number: "03",
    title: "Integrated Marketing Solutions",
    body: "SEO combined with PPC, content, and brand positioning.",
  },
  {
    number: "04",
    title: "Transparent Reporting",
    body: "Clear dashboards and visibility tracking across AI platforms.",
  },
  {
    number: "05",
    title: "Results‑Driven Approach",
    body: "Data‑backed strategies that deliver measurable ROI.",
  },
] as const;

function WhyChooseAiSvSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For AI & Search Visibility Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Partnering with WellsGroup means working with a team that understands both traditional SEO and the future of AI search."
            }
          </p>
        </div>
        <div className="flex flex-col gap-[48px] w-full">
          <div className="flex gap-[48px] items-stretch justify-center w-full">
            {whyChooseAiSv.slice(0, 3).map((card) => (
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
          </div>
          <div className="flex gap-[48px] items-stretch justify-center w-full">
            {whyChooseAiSv.slice(3).map((card) => (
              <article
                key={card.number}
                className="bg-[#333] flex flex-col w-[395px] gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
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
          </div>
        </div>
        <GradientCtaButton darkSurface>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function AiSearchVisibilityBody() {
  return (
    <>
      <AiSvLightBlockA />
      <WhyChooseAiSvSection />
    </>
  );
}
