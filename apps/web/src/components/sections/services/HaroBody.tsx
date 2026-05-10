/* eslint-disable @next/next/no-img-element */
/**
 * HARO Link Building body — Figma node 870:42717.
 *
 * Layout: 4 outer panels packing 6 sub-sections.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. What Is HARO? The No. 1 Strategy You Need To Succeed
 *         (image left + 3-paragraph body, NO CTA, navy `#0a1f44` H2)
 *     A2. Share Your Expertise And Earn HARO Backlinks From Big Media
 *         (heading-left + 2-paragraph body+CTA-right + black CTA
 *         "Build High‑Authority Links")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. How HARO Works (centered + 2-paragraph intro +
 *         3 numbered cards 1×3 + closing paragraph, NO CTA)
 *     B2. Why Your Business Needs HARO Link Building
 *         (centered + 1-line intro + 6 `Title → desc` arrow items
 *         2×3 + gradient CTA "Start Building Links Today")
 *  C. Light rounded panel B:
 *     C1. WellsGroup HARO Link Building Deliverables
 *         (6 unnumbered cards 2×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For HARO Link Building
 *     (6 numbered cards 3×2 + gradient CTA "Partner With WellsGroup").
 *     H2 omits `?`. Intro uses `--secondary-white` color quirk.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. What Is HARO? ==============

function WhatIsHaroBlock() {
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
          <source src="/videos/haro-what-is.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0a1f44]">
          What Is HARO? The No. 1 Strategy You Need To Succeed
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "HARO (Help A Reporter Out, rebranded as Connectively in 2024) is a digital PR platform that connects journalists with industry experts. More than 75,000 journalists and bloggers from outlets like The New York Times, Reuters, and The Wall Street Journal use HARO to source credible insights."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Acquire high‑authority backlinks from niche‑relevant sites and boost your search engine ranking with WellsGroup’s HARO link building service. We connect your expertise with journalists and media outlets to earn authentic media coverage that strengthens visibility, credibility, and long‑term SEO growth."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With the right HARO strategy, WellsGroup helps you build high‑quality backlinks, brand awareness, and industry authority — regardless of your niche."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. Share Your Expertise ==============

function ShareYourExpertiseBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
        Share Your Expertise And Earn HARO Backlinks From Big Media
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup offers done‑for‑you HARO link building services to supercharge your backlink profile. Our off‑page SEO experts manage the entire process — from identifying opportunities to crafting compelling pitches and securing placements in reputable outlets."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "We leverage HARO to feature your brand on high domain authority sites such as Forbes, AOL, Business Insider, and more, positioning you as a trusted thought leader in your industry."
            }
          </p>
        </div>
        <BlackCtaButton>{"Build High‑Authority Links"}</BlackCtaButton>
      </div>
    </div>
  );
}

function HaroLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhatIsHaroBlock />
      <ShareYourExpertiseBlock />
    </section>
  );
}

// ============== B1. How HARO Works — 3 numbered cards ==============

const haroProcessCards = [
  {
    number: "01",
    title: "Journalists Submit Queries ",
    body: "Reporters post requests for expert input.",
  },
  {
    number: "02",
    title: "Sources Respond",
    body: "WellsGroup crafts compelling, tailored responses for each query.",
  },
  {
    number: "03",
    title: "Media Coverage Secured ",
    body: "Journalists feature your insights, earning backlinks and exposure.",
  },
] as const;

function HowHaroWorksBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          How HARO Works
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
          {
            "HARO provides a direct bridge between journalists and industry experts. WellsGroup manages the entire process to ensure \nyour brand earns natural, high‑quality backlinks that comply with Google’s guidelines and deliver measurable SEO impact:"
          }
        </p>
      </div>
      <div className="flex gap-[32px] items-stretch justify-center w-full">
        {haroProcessCards.map((card) => (
          <article
            key={card.number}
            className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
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
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
        {
          "This process ensures natural, high‑quality backlinks that comply with Google’s guidelines and deliver measurable SEO impact."
        }
      </p>
    </div>
  );
}

// ============== B2. Why Your Business Needs HARO ==============

const whyBusinessNeedsHaroItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Broader Revenue Opportunities → Reach new audiences through earned media.",
      "Increased Brand Awareness → Gain free publicity in respected publications.",
      "High DR Backlinks → Secure links from domains with DR 70+.",
    ],
    [
      "Stronger Industry Connections → Build relationships with journalists and influencers.",
      "Increased Domain Authority → Strengthen your site’s authority in SERPs.",
      "Improved Search Performance → Boost rankings and referral traffic.",
    ],
  ] as const;

function WhyBusinessNeedsHaroBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs HARO Link Building
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-full">
          {
            "HARO link building is one of the most effective ways to grow your brand authority and SEO performance:"
          }
        </p>
      </div>
      <div className="flex gap-[12px] items-start w-full">
        {whyBusinessNeedsHaroItems.map((col, idx) => (
          <ul key={idx} className="flex flex-col flex-1 gap-[12px] items-start">
            {col.map((label) => (
              <li key={label} className="flex gap-[16px] items-center">
                <GradientCheckIcon />
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <GradientCtaButton darkSurface>Start Building Links Today</GradientCtaButton>
    </div>
  );
}

function HaroDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <HowHaroWorksBlock />
      <WhyBusinessNeedsHaroBlock />
    </section>
  );
}

// ============== C. HARO Deliverables — 6 cards 2×3 ==============

const haroDeliverables: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Focused HARO Strategy",
    body: "Target high‑authority publications for maximum SEO impact.",
  },
  {
    title: "Outstanding Copy ",
    body: "Concise, compelling pitches that get noticed.",
  },
  {
    title: "Persona Templates ",
    body: "Tailored profiles to increase acceptance rates.",
  },
  {
    title: "High DR Backlinks",
    body: "Secure links from trusted domains.",
  },
  {
    title: "Published Article Tracking ",
    body: "Full reporting of placements and backlinks.",
  },
  {
    title: "Detailed Live Reports",
    body: "Transparent insights into campaign performance.",
  },
];

function HaroDeliverablesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup HARO Link Building Deliverables
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Our deliverables are designed to maximize visibility, credibility,
            and ROI:
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {haroDeliverables.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.title}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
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

// ============== D. Why Choose WellsGroup ==============

const whyChooseHaro = [
  {
    number: "01",
    title: "Expert Team ",
    body: "Specialists in HARO outreach and SEO.",
  },
  {
    number: "02",
    title: "Focused Pitching Process ",
    body: "Proven formula to secure high‑value links.",
  },
  {
    number: "03",
    title: "Proven Track Record ",
    body: "Successful placements in Forbes, Yahoo, Entrepreneur, and more.",
  },
  {
    number: "04",
    title: "Human‑Driven AI ",
    body: "Combining automation with expert review for authentic pitches.",
  },
  {
    number: "05",
    title: "Competitive Pricing ",
    body: "Flexible packages designed for ROI.",
  },
  {
    number: "06",
    title: "No Long‑Term Contracts ",
    body: "Month‑to‑month service focused on consistent delivery.",
  },
] as const;

function WhyChooseHaroSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor HARO Link Building"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1] text-center px-[80px]">
            {
              "Partnering with WellsGroup means working with a team that blends expertise, technology, and creativity to deliver measurable results:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseHaro.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.number}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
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

export function HaroBody() {
  return (
    <>
      <HaroLightBlockA />
      <HaroDarkBlockB />
      <HaroDeliverablesSection />
      <WhyChooseHaroSection />
    </>
  );
}
