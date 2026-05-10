/* eslint-disable @next/next/no-img-element */
/**
 * Digital PR body — Figma node 869:44059.
 *
 * Layout: 4 outer panels packing 8 sub-sections. The dark band wraps
 * the largest cluster (4 sub-blocks 5+6+7+8) seen on any sister page.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. WellsGroup Digital PR Outreach Solutions To Secure Valuable
 *         Media Exposure (image left + 2-paragraph body, NO CTA)
 *     A2. What Is Digital PR Outreach And Why Do You Need It?
 *         (heading-left + sub-headline / right body + 3 single-line
 *         gradient-check items + closing paragraph + black CTA
 *         "Boost My Authority")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. How Digital PR Enhances Your SEO (heading-left + 2¶
 *         body-right, NO CTA)
 *     B2. Traditional PR vs. Digital PR Outreach: Which To Choose?
 *         (centered H2 + 2 comparison cards + closing paragraph,
 *         NO CTA)
 *     B3. Types Of Digital PR Outreach (centered H2 + 2¶ intro +
 *         3 transparent text cards `w-[284px]` + closing paragraph
 *         + gradient CTA "Get My Free Proposal")
 *     B4. Why Your Business Needs Online PR Services (centered + 1¶
 *         intro + 6 `Title → desc` arrow items 2×3 + gradient CTA
 *         "Speak To A PR Expert")
 *  C. Light rounded panel B:
 *     C1. WellsGroup Digital PR Services (9 unnumbered cards 3×3 +
 *         black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Your Marketing PR
 *     Agency (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup"). H2 omits `?`.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Outreach Solutions ==============

function OutreachSolutionsBlock() {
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
          <source src="/videos/digital-pr-outreach.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          WellsGroup Digital PR Outreach Solutions To Secure Valuable Media
          Exposure
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup empowers your brand to establish authority and improve organic search performance through tailored digital PR strategies. By leveraging strong connections with top‑tier online publications, we secure valuable media coverage that drives referral traffic, earns high‑quality backlinks, and positions your business as a trusted leader in your industry."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Through WellsGroup’s strategic online PR services, you can reach a wider audience, boost brand recognition, and achieve measurable growth without relying on aggressive sales tactics. We focus on creating informative, linkable assets that resonate with your target audience, delivering long‑term impact and sustainable results for your business."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. What Is Digital PR Outreach ==============

const whatIsDigitalPrItems: ReadonlyArray<string> = [
  "Reach A Wider Audience",
  "Build Brand Authority",
  "Drive Referral Traffic",
];

function WhatIsDigitalPrBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is Digital PR Outreach And Why Do You Need It?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          {
            "Digital PR outreach is the process of building relationships with online journalists, bloggers, and influencers to promote your brand, content, or products."
          }
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup crafts compelling pitches and distributes them to relevant publications to secure media coverage and backlinks for your website."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Through strategic online PR services, you can:
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {whatIsDigitalPrItems.map((label) => (
              <li key={label} className="flex gap-[16px] items-center">
                <GradientCheckIcon />
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Unlike aggressive sales tactics, WellsGroup focuses on informative, linkable assets that position your brand as a trusted authority."
            }
          </p>
        </div>
        <BlackCtaButton>Boost My Authority</BlackCtaButton>
      </div>
    </div>
  );
}

function DigitalPrLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <OutreachSolutionsBlock />
      <WhatIsDigitalPrBlock />
    </section>
  );
}

// ============== B1. How Digital PR Enhances Your SEO ==============

function HowDigitalPrEnhancesSeoBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          How Digital PR Enhances Your SEO
        </h2>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Google rewards websites with authentic backlink profiles that grow naturally. WellsGroup helps you create relevant, valuable, and newsworthy content that earns citations, backlinks, and syndication across digital platforms."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "The result is higher domain authority, improved keyword visibility, and increased referral traffic — all contributing to stronger rankings, more conversions, and sustainable sales growth. Digital PR works hand‑in‑hand with SEO to build a powerful online presence and establish long‑term brand authority."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B2. Traditional PR vs. Digital PR ==============

const traditionalVsDigitalCards = [
  {
    title: "Traditional PR Outreach",
    body: "Focuses on print, TV, and radio coverage, press releases, and event coordination. While effective for broad reach, it often delivers one‑way communication and slower results.",
  },
  {
    title: "Digital PR Outreach",
    body: "Builds relationships with online journalists, bloggers, and influencers. It emphasizes shareable content, backlinks, and two‑way engagement, offering faster turnaround times and greater creativity.",
  },
] as const;

function TraditionalVsDigitalBlock() {
  return (
    <div className="flex flex-col gap-[24px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
        Traditional PR vs. Digital PR Outreach: Which To Choose?
      </h2>
      <div className="flex gap-[32px] items-stretch justify-center w-full">
        {traditionalVsDigitalCards.map((card) => (
          <article
            key={card.title}
            className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px] self-stretch"
          >
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white text-center w-full">
              {card.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {card.body}
            </p>
          </article>
        ))}
      </div>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[120px]">
        {
          "For brands seeking measurable online growth, stronger SEO performance, and niche audience engagement, digital PR outreach is the essential strategy. Traditional PR can complement it, but digital PR is the driver of modern visibility."
        }
      </p>
    </div>
  );
}

// ============== B3. Types Of Digital PR Outreach ==============

const typesOfPrCards = [
  {
    title: "Social Media PR ",
    body: "Direct pitches and promotions through social platforms, targeting journalists, bloggers, and influencers with personalized engagement.",
  },
  {
    title: "Influencer/Blogger PR ",
    body: "Collaborations with trusted influencers and bloggers to extend reach, build credibility, and amplify your brand message.",
  },
  {
    title: "Press Release/Editorial Outreach",
    body: "Company news, thought leadership, and editorial placements in top publications to secure visibility and authority.",
  },
] as const;

function TypesOfDigitalPrBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Types Of Digital PR Outreach
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[100px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "At WellsGroup, we design custom digital PR strategies that maximize exposure and deliver measurable results."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Our outreach methods combine creativity, credibility, and precision to ensure your brand connects with the right audience."
            }
          </p>
        </div>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {typesOfPrCards.map((card) => (
          <article
            key={card.title}
            className="flex flex-col gap-[12px] self-stretch shrink-0 w-[284px]"
          >
            <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white text-center">
              {card.title}
            </h3>
            <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8] text-center">
              {card.body}
            </p>
          </article>
        ))}
      </div>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[100px]">
        {
          "With WellsGroup, your brand gains media coverage, backlinks, and audience trust through ethical, data‑driven PR outreach."
        }
      </p>
      <GradientCtaButton darkSurface>Get My Free Proposal</GradientCtaButton>
    </div>
  );
}

// ============== B4. Why Your Business Needs Online PR ==============

const whyBusinessNeedsPrItems: ReadonlyArray<readonly [string, string, string]> =
  [
    [
      "Demonstrate Expertise → Showcase your authority with research articles, infographics, and videos.",
      "Build Relationships → Create lasting connections with journalists, bloggers, and influencers.",
      "Hard To Copy/Dilute → Earn quality backlinks that competitors cannot easily replicate.",
    ],
    [
      "Organic Traffic Boost → Gain visibility through features in digital publications.",
      "Cost‑Effective → Reach targeted audiences without expensive paid placements.",
      "Mitigate Crisis → Protect your reputation with strategic responses to negative press.",
    ],
  ] as const;

function WhyBusinessNeedsPrBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Why Your Business Needs Online PR Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          {
            "WellsGroup’s online PR services give your brand the edge to rise above the noise, securing attention from both media and audiences."
          }
        </p>
      </div>
      <div className="flex gap-[12px] items-start w-full">
        {whyBusinessNeedsPrItems.map((col, idx) => (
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
      <GradientCtaButton darkSurface>Speak To A PR Expert</GradientCtaButton>
    </div>
  );
}

function DigitalPrDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <HowDigitalPrEnhancesSeoBlock />
      <TraditionalVsDigitalBlock />
      <TypesOfDigitalPrBlock />
      <WhyBusinessNeedsPrBlock />
    </section>
  );
}

// ============== C. Digital PR Services — 9 cards 3×3 ==============

const digitalPrServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Manual Outreach Service",
    body: "Build and nurture relationships with credible websites and industry leaders.",
  },
  {
    title: "PR SEO Services",
    body: "Align PR campaigns with SEO strategies to boost organic performance.",
  },
  {
    title: "Link Building ",
    body: "Strengthen your backlink profile with ethical, high‑quality placements.",
  },
  {
    title: "Content Marketing",
    body: "Craft multimedia assets that resonate with audiences and secure coverage.",
  },
  {
    title: "Guest Posts",
    body: "Publish thought leadership content in reputable publications.",
  },
  {
    title: "Niche Edits ",
    body: "Earn legitimate backlinks through placements in existing indexed articles.",
  },
  {
    title: "Brand Mentions ",
    body: "Convert unlinked mentions into backlinks to drive referral traffic.",
  },
  {
    title: "Sponsorship Campaigns",
    body: "Connect with local communities and broaden reach through grassroots initiatives.",
  },
  {
    title: "White Label Blogger Outreach",
    body: "Secure influencer collaborations and provide brandable reports for agencies.",
  },
];

function DigitalPrServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Digital PR Services
          </h2>
          <div className="flex flex-col gap-[16px] items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "WellsGroup integrates PR and SEO to deliver measurable growth and sustainable brand authority."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "Our services are designed to strengthen visibility, credibility, and long‑term impact:"
              }
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {digitalPrServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseDigitalPr = [
  {
    number: "01",
    title: "Powered By Data",
    body: "Advanced analytics and market research guide every campaign.",
  },
  {
    number: "02",
    title: "High‑Level Personalization ",
    body: "Tailor‑made strategies aligned with your brand identity.",
  },
  {
    number: "03",
    title: "Client‑Centric Approach ",
    body: "Transparent communication and long‑term partnerships.",
  },
  {
    number: "04",
    title: "Premium Connections ",
    body: "Established relationships with influential publishers and journalists.",
  },
  {
    number: "05",
    title: "Creative Content Development ",
    body: "Innovative storytelling and multimedia assets that capture attention.",
  },
  {
    number: "06",
    title: "Social Media Mastery ",
    body: "Leverage social platforms for outreach, engagement, and amplification.",
  },
] as const;

function WhyChooseDigitalPrSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Your Marketing PR Agency"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "Partnering with WellsGroup means working with a team that blends creativity, data, and relationships to deliver measurable impact:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseDigitalPr.slice(rowStart, rowStart + 3).map((card) => (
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

export function DigitalPrBody() {
  return (
    <>
      <DigitalPrLightBlockA />
      <DigitalPrDarkBlockB />
      <DigitalPrServicesSection />
      <WhyChooseDigitalPrSection />
    </>
  );
}
