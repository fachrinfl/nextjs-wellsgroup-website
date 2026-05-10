/**
 * AI Brand Visibility Audit body — Figma node 898:71154.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. What Is WellsGroup AI Brand Visibility Audit (looping video
 *         left + heading + intro + 3 gradient-check Discover/Track/
 *         Scale items right, NO CTA)
 *     A2. What Matters In AI Visibility (centered heading + intro + 5
 *         gradient-check items in 2-col 3+2 layout + black CTA
 *         "Request My AI Visibility Audit")
 *  B. Dark FULL-WIDTH NON-rounded band — WellsGroup AI Brand Visibility
 *     Audit Services (centered H2 + 2-line intro + 6 unnumbered cards
 *     3×2 + gradient CTA "Get My Free Proposal")
 *  C. Light rounded — Your Search for AI Visibility Audit Services
 *     Ends Here (centered H2 + 2-line intro + 6 unnumbered cards 3×2 +
 *     black CTA "Talk To An AI SEO Expert")
 *  D. Dark rounded — Why Choose WellsGroup For AI Brand Visibility
 *     Audit Services (mixed-weight 2-line H2 via <br> + intro + 5
 *     numbered cards in 3+2 layout + gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. What Is WellsGroup AI Brand Visibility Audit ==============

type CheckItem = { prefix: string; body: string };

const whatIsBullets: readonly CheckItem[] = [
  {
    prefix: "Discover",
    body: "Identify how your brand appears in AI engines like Google AI Overviews, Bing Copilot, ChatGPT, and Perplexity.",
  },
  {
    prefix: "Track",
    body: "Monitor visibility shifts, competitor benchmarks, and brand mentions in real time.",
  },
  {
    prefix: "Scale",
    body: "Implement targeted optimizations to expand reach, strengthen authority, and grow market share.",
  },
];

function WhatIsAuditBlock() {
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
          <source src="/videos/ai-audit-what-is.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <div className="flex flex-col gap-[16px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            What Is WellsGroup AI Brand Visibility Audit
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "The AI Brand Visibility Audit is WellsGroup’s solution to help businesses discover, track, and scale their presence across AI search experiences."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {whatIsBullets.map((item) => (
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
      </div>
    </div>
  );
}

// ============== A2. What Matters In AI Visibility ==============

const whatMattersCol1: readonly CheckItem[] = [
  {
    prefix: "Brand Perception",
    body: "How AI engines interpret and recommend your business.",
  },
  {
    prefix: "Authority Signals",
    body: "Content, reviews, and citations that influence AI recommendations.",
  },
  {
    prefix: "Traffic Diversification",
    body: "Capturing audiences across multiple AI platforms, not just Google.",
  },
];

const whatMattersCol2: readonly CheckItem[] = [
  {
    prefix: "Risk Mitigation",
    body: "Countering traffic declines from zero‑click AI answers.",
  },
  {
    prefix: "Revenue Impact",
    body: "Connecting AI mentions directly to leads, conversions, and ROI.",
  },
];

function WhatMattersBullet({ item }: { item: CheckItem }) {
  return (
    <li className="flex gap-[16px] items-start w-full">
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
  );
}

function WhatMattersBlock() {
  return (
    <div className="flex flex-col gap-[24px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
        What Matters In AI Visibility
      </h2>
      <div className="flex flex-col gap-[32px] items-center px-[80px] w-full">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          {
            "In the age of AI search, visibility isn’t just about rankings — it’s about being the trusted answer. WellsGroup focuses on the signals that matter most:"
          }
        </p>
        <div className="flex gap-[24px] items-start w-full">
          <ul className="flex flex-col flex-1 gap-[12px]">
            {whatMattersCol1.map((item) => (
              <WhatMattersBullet key={item.prefix} item={item} />
            ))}
          </ul>
          <ul className="flex flex-col flex-1 gap-[12px]">
            {whatMattersCol2.map((item) => (
              <WhatMattersBullet key={item.prefix} item={item} />
            ))}
          </ul>
        </div>
        <BlackCtaButton>Request My AI Visibility Audit</BlackCtaButton>
      </div>
    </div>
  );
}

function AiAuditLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhatIsAuditBlock />
      <WhatMattersBlock />
    </section>
  );
}

// ============== B. WellsGroup AI Brand Visibility Audit Services ==============

const auditServices = [
  {
    title: "LLM Visibility Assessment",
    body: "Identify where your brand appears in large language model (LLM) search results.",
  },
  {
    title: "Brand Perception Analysis",
    body: "Gain insights into how AI engines interpret and recommend your brand.",
  },
  {
    title: "OmniSEO® Audit",
    body: "Leverage proprietary technology to evaluate your AI visibility performance.",
  },
  {
    title: "Visibility Roadmap",
    body: "Receive a step‑by‑step strategy tailored to your business goals.",
  },
  {
    title: "Targeted Optimizations",
    body: "Implement prioritized actions to strengthen citations and authority.",
  },
  {
    title: "AI Visibility Tracking",
    body: "Monitor real‑time changes across multiple AI search engines.",
  },
] as const;

function AiAuditServicesSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            WellsGroup AI Brand Visibility Audit Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Our AI Brand Visibility Audit delivers a complete framework to help your business understand, monitor, and expand its presence across AI search experiences."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {auditServices.slice(rowStart, rowStart + 3).map((card) => (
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
        <GradientCtaButton darkSurface>Get My Free Proposal</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. Your Search for AI Visibility Audit Services Ends Here ==============

const endsHereServices = [
  {
    title: "Shape Brand Perception",
    body: "Influence how large language models (LLMs) interpret and recommend your brand with targeted AI optimizations.",
  },
  {
    title: "Expand Online Reach",
    body: "Get discovered across AI search experiences — from ChatGPT conversations to Google AI Overviews — with WellsGroup’s LLM SEO experts.",
  },
  {
    title: "Reduce Risk",
    body: "Offset traffic declines by implementing actionable steps that make your brand discoverable across platforms like Alexa, Perplexity, Meta AI, and more.",
  },
  {
    title: "Grow Market Share",
    body: "Create measurable impact on your bottom line with strategies and software designed to scale and prove AI brand visibility.",
  },
  {
    title: "Move Faster Than Competitors",
    body: "Eliminate delays with a solution that provides the talent and technology needed to achieve AI search visibility goals.",
  },
  {
    title: "Unlock AI SEO Experts",
    body: "Gain instant access to proven strategists who have delivered hundreds of successful AI SEO campaigns — without the wait of hiring or outsourcing.",
  },
] as const;

function EndsHereSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            Your Search for AI Visibility Audit Services Ends Here
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[100px]">
            {
              "When your company partners with WellsGroup, you gain more than just an audit — you gain a strategy to shape perception, expand reach, and accelerate growth in the age of AI search."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {endsHereServices.slice(rowStart, rowStart + 3).map((card) => (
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
        <BlackCtaButton>Talk To An AI SEO Expert</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup For AI Brand Visibility Audit Services ==============

const whyChooseAudit = [
  {
    number: "01",
    title: "Proven Expertise",
    body: "A team of seasoned professionals with deep experience in SEO and AI optimization.",
  },
  {
    number: "02",
    title: "Proprietary Technology",
    body: "OmniSEO® provides real‑time visibility insights powered by billions of data points.",
  },
  {
    number: "03",
    title: "Outcome‑Driven Approach",
    body: "Strategies focused on generating leads, conversions, and measurable ROI.",
  },
  {
    number: "04",
    title: "Future‑Proof Solutions",
    body: "Adaptive frameworks designed to evolve with AI search innovations.",
  },
  {
    number: "05",
    title: "Transparent Reporting",
    body: "Clear dashboards and monthly reviews that keep you informed at every step.",
  },
] as const;

function WhyChooseAuditSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-line">
            {"Why Choose WellsGroup For\nAI Brand Visibility Audit Services"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            Partnering with WellsGroup means working with a team that blends
            expertise, technology, and adaptability to deliver measurable
            growth.
          </p>
        </div>
        <div className="flex flex-col gap-[48px] w-full">
          <div className="flex gap-[48px] items-stretch justify-center w-full">
            {whyChooseAudit.slice(0, 3).map((card) => (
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
            {whyChooseAudit.slice(3).map((card) => (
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

export function AiBrandVisibilityAuditBody() {
  return (
    <>
      <AiAuditLightBlockA />
      <AiAuditServicesSection />
      <EndsHereSection />
      <WhyChooseAuditSection />
    </>
  );
}
