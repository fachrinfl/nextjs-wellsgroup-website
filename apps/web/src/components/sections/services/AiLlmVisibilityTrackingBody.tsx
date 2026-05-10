/**
 * AI & LLM Visibility Tracking body — Figma node 898:67579.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100) —
 *     packs THREE sub-blocks:
 *     A1. Innovative AI Tracking Technology To Inform Your Strategy
 *         (looping video left + heading + intro paragraph + 5
 *         gradient-check bulleted items right + black CTA)
 *     A2. WellsGroup AI & LLM Visibility Tracking (heading-left /
 *         single intro paragraph right, no CTA, no bullets)
 *     A3. WellsGroup AI & LLM Visibility Tracking Services (centered
 *         intro + 5 unnumbered cards in 3+2 layout + black CTA)
 *  B. Dark FULL-WIDTH NON-rounded band — Why Choose WellsGroup For AI
 *     & LLM Visibility Tracking Services (mixed-weight 2-line H2 via
 *     <br> + intro + 5 numbered cards in 3+2 layout + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Innovative AI Tracking Technology ==============

type CheckItem = { prefix: string; body: string };

const innovativeBullets: readonly CheckItem[] = [
  {
    prefix: "Multi‑Engine Tracking",
    body: "Monitor visibility across Google, Bing Copilot, ChatGPT, Perplexity, Meta AI, and more.",
  },
  {
    prefix: "Question‑Level Insights",
    body: "Understand how your brand is cited in AI answers.",
  },
  {
    prefix: "Competitor Benchmarking",
    body: "Compare visibility against competitors in AI search.",
  },
  {
    prefix: "Full‑Funnel Tracking",
    body: "Connect AI mentions to leads, conversions, and revenue.",
  },
  {
    prefix: "AI Visibility Consultants",
    body: "Expert support to outmaneuver competition.",
  },
];

function InnovativeAiTrackingBlock() {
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
          <source src="/videos/ai-tracking-innovative.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <div className="flex flex-col gap-[16px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Innovative AI Tracking Technology To Inform Your Strategy
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup’s OmniSEO® platform combines advanced features with expert guidance to help your business strengthen presence, leverage AI for growth, and track performance across multiple engines."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {innovativeBullets.map((item) => (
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
        <BlackCtaButton>Master My AI Search Presence</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. WellsGroup AI & LLM Visibility Tracking ==============

function WellsGroupAiLlmTrackingBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1">
        WellsGroup AI & LLM Visibility Tracking
      </h2>
      <p className="flex-1 font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
        {
          "Stay visible in the age of intelligent search with WellsGroup’s OmniSEO® technology and expert strategies. We help your brand monitor, optimize, and grow visibility across AI platforms like Google AI Overviews, Bing Copilot, ChatGPT, Perplexity, and Meta AI."
        }
      </p>
    </div>
  );
}

// ============== A3. WellsGroup AI & LLM Visibility Tracking Services ==============

const aiTrackingServices = [
  {
    title: "Multi‑Engine Tracking",
    body: "Monitor brand visibility across all major AI search engines.",
  },
  {
    title: "Question‑Level Insights",
    body: "Understand how your brand is cited in AI answers.",
  },
  {
    title: "Competitor Benchmarking",
    body: "Compare visibility against competitors in AI search.",
  },
  {
    title: "Full‑Funnel Tracking",
    body: "Connect AI mentions to leads, conversions, and revenue.",
  },
  {
    title: "AI Visibility Consultants",
    body: "Expert guidance to outmaneuver competition.",
  },
] as const;

function AiTrackingServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup AI & LLM Visibility Tracking Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Our AI & LLM Visibility Tracking services are designed to give your
          business a measurable advantage:
        </p>
      </div>
      <div className="flex flex-col gap-[48px] w-full">
        <div className="flex gap-[48px] items-stretch justify-center w-full">
          {aiTrackingServices.slice(0, 3).map((card) => (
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
        </div>
        <div className="flex gap-[48px] items-stretch justify-center w-full">
          {aiTrackingServices.slice(3).map((card) => (
            <article
              key={card.title}
              className="bg-[#333] flex flex-col w-[394.667px] gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
            >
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
      <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
    </div>
  );
}

function AiTrackingLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <InnovativeAiTrackingBlock />
      <WellsGroupAiLlmTrackingBlock />
      <AiTrackingServicesBlock />
    </section>
  );
}

// ============== B. Why Choose WellsGroup For AI & LLM Visibility Tracking Services ==============

const whyChooseAiTracking = [
  {
    number: "01",
    title: "Proven Expertise",
    body: "Experienced team across SEO, content, and AI optimization.",
  },
  {
    number: "02",
    title: "Proprietary Technology",
    body: "OmniSEO® delivers real‑time visibility insights.",
  },
  {
    number: "03",
    title: "Outcome‑Driven Approach",
    body: "Strategies built to drive leads, conversions, and revenue.",
  },
  {
    number: "04",
    title: "Future‑Proof Solutions",
    body: "Adaptability to evolving AI search environments.",
  },
  {
    number: "05",
    title: "Transparent Reporting",
    body: "Clear dashboards and monthly performance reviews.",
  },
] as const;

function WhyChooseAiTrackingSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup For\nAI & LLM Visibility Tracking Services"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            Partnering with WellsGroup means investing in expertise, technology,
            and measurable growth.
          </p>
        </div>
        <div className="flex flex-col gap-[48px] w-full">
          <div className="flex gap-[48px] items-stretch justify-center w-full">
            {whyChooseAiTracking.slice(0, 3).map((card) => (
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
            {whyChooseAiTracking.slice(3).map((card) => (
              <article
                key={card.number}
                className="bg-[#333] flex flex-col w-[394.667px] gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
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

export function AiLlmVisibilityTrackingBody() {
  return (
    <>
      <AiTrackingLightBlockA />
      <WhyChooseAiTrackingSection />
    </>
  );
}
