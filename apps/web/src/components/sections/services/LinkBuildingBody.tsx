/* eslint-disable @next/next/no-img-element */
/**
 * Link Building Services body — Figma node 870:40063.
 *
 * Layout: 5 outer panels packing 8 sub-sections:
 *  A. Light rounded panel A (gap-100):
 *     A1. Maximize Your Organic Reach With High‑Authority Link
 *         Building (image left + 3-paragraph body, NO CTA)
 *     A2. Why Domain Authority Matters In Link Building
 *         (heading-left + sub-headline / right body + 3 gradient-check
 *         items + black CTA "Build Quality Links")
 *     A3. WellsGroup Protects Your Website From Black Hat Penalties
 *         (centered H2 + body + 3 gradient-check items 1×3 stacked +
 *         duplicate closing paragraph (Figma copy bug) + black CTA
 *         "Enlist White Hat Link Building")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. WellsGroup White Hat Link Building Services
 *         (centered 2-line H2 + 4 gradient-check items 2×2, NO CTA)
 *     B2. White Label Link Building Solutions For Agencies
 *         (heading-left+sub / right body + 3 gradient-check items +
 *         bold-inline closing paragraph + gradient CTA
 *         "Avoid Unfair Link Building Services")
 *     B3. WellsGroup Link Building Stats (centered + 6 stat cards 3+3
 *         with `#d735ff → #008adf` gradient-text numbers + closing
 *         paragraph + gradient CTA "Leverage Link Building
 *         Opportunities")
 *  C. Light rounded panel B:
 *     C1. WellsGroup SEO Link Building Services (9 cards 3×3 +
 *         2 cards centered row 4 = 11 cards + black CTA
 *         "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Your Link Building
 *     Services (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup"). H2 omits `?`.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Maximize Your Organic Reach ==============

function MaximizeOrganicReachBlock() {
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
          <source src="/videos/link-building-organic-reach.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          {"Maximize Your Organic Reach With High‑Authority Link Building"}
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Establish online authority and improve your SEO performance with WellsGroup’s link building services."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "SEO link building is the process of promoting your website content to secure backlinks from trusted, high‑authority domains. This strategy helps you build new relationships with credible sites, diversify traffic sources, and reach more qualified leads than ever before."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup delivers ethical, data‑driven link building solutions designed to strengthen your domain authority, boost search rankings, and drive measurable organic growth."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. Why Domain Authority Matters ==============

const domainAuthorityItems: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Enhance User Discovery",
    body: "Improve visibility in valuable search pathways.",
  },
  {
    title: "Rank Faster And Higher ",
    body: "Boost SEO potential with strong domain authority.",
  },
  {
    title: "Strengthen SEO Value ",
    body: "Pass valuable link equity to your site.",
  },
];

function WhyDomainAuthorityBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why Domain Authority Matters In Link Building
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          Rank Faster. Build Trust. Drive Growth.
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "High‑quality backlinks from authoritative domains signal to search engines that your site is credible."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            WellsGroup helps you:
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {domainAuthorityItems.map((item) => (
              <li key={item.title} className="flex gap-[16px] items-start">
                <span className="pt-[4px]">
                  <GradientCheckIcon />
                </span>
                <div className="flex flex-col flex-1 gap-[4px]">
                  <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                    {item.title}
                  </p>
                  <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <BlackCtaButton>Build Quality Links</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A3. Black Hat Penalties ==============

const blackHatItems: ReadonlyArray<string> = [
  "Severe Penalties → Deindexing from Google and other search engines.",
  "Loss Of Rankings → Decline in organic traffic and visibility.",
  "Brand Damage → Reduced credibility and long‑term reputation loss.",
];

function BlackHatPenaltiesBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
          WellsGroup Protects Your Website From Black Hat Penalties
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          {
            "Search engine guidelines exist to create a safe and trustworthy digital environment. Yet, many businesses risk their credibility by using black hat link building tactics that may deliver short‑term wins but ultimately cause long‑term damage."
          }
        </p>
      </div>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
        Risks of black hat link building include:
      </p>
      <ul className="flex flex-col gap-[12px] items-center">
        {blackHatItems.map((label) => (
          <li key={label} className="flex gap-[16px] items-center">
            <GradientCheckIcon />
            <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
              {label}
            </p>
          </li>
        ))}
      </ul>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
        {
          "Search engine guidelines exist to create a safe and trustworthy digital environment. Yet, many businesses risk their credibility by using black hat link building tactics that may deliver short‑term wins but ultimately cause long‑term damage."
        }
      </p>
      <BlackCtaButton>Enlist White Hat Link Building</BlackCtaButton>
    </div>
  );
}

function LinkBuildingLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <MaximizeOrganicReachBlock />
      <WhyDomainAuthorityBlock />
      <BlackHatPenaltiesBlock />
    </section>
  );
}

// ============== B1. White Hat Services — 4 gradient-check items 2×2 ==============

const whiteHatItems: ReadonlyArray<readonly [
  { title: string; body: string },
  { title: string; body: string },
]> = [
  [
    {
      title: "Custom Strategy Development",
      body: "Tailored link building plans for your industry.",
    },
    {
      title: "SEO Wireframe Creation ",
      body: "Internal frameworks to maximize backlink opportunities.",
    },
  ],
  [
    {
      title: "Continuous Monitoring ",
      body: "Ongoing quality checks to ensure compliance.",
    },
    {
      title: "Transparent Reporting",
      body: "Clear insights with measurable results.",
    },
  ],
] as const;

function WhiteHatServicesBlock() {
  return (
    <div className="flex flex-col gap-[24px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[80px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-[650px] whitespace-pre-wrap">
          {"WellsGroup White Hat \nLink Building Services"}
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8] text-center">
            Strengthen Your SEO With Ethical Strategies
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Our proven process includes:
          </p>
        </div>
      </div>
      <div className="flex gap-[32px] items-start justify-center px-[200px] w-full">
        {whiteHatItems.map((col, idx) => (
          <ul key={idx} className="flex flex-col flex-1 gap-[12px] items-start">
            {col.map((item) => (
              <li key={item.title} className="flex gap-[16px] items-start">
                <span className="pt-[4px]">
                  <GradientCheckIcon />
                </span>
                <div className="flex flex-col flex-1 gap-[4px]">
                  <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                    {item.title}
                  </p>
                  <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// ============== B2. White Label Solutions For Agencies ==============

const whiteLabelItems: ReadonlyArray<string> = [
  "Fulfill Client Needs Efficiently",
  "Deliver Measurable SEO Improvements",
  "Boost Agency Reputation",
];

function WhiteLabelSolutionsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          White Label Link Building Solutions For Agencies
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          Custom Campaigns That Deliver Positive Results
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[24px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "WellsGroup also supports agencies with white label link building services."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            WellsGroup helps you:
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {whiteLabelItems.map((label) => (
              <li key={label} className="flex gap-[16px] items-center">
                <GradientCheckIcon />
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {"Our own campaigns have surpassed "}
            <span className="font-semibold">100,000 backlinks</span>
            {", proving our expertise and consistent execution."}
          </p>
        </div>
        <GradientCtaButton darkSurface>
          Avoid Unfair Link Building Services
        </GradientCtaButton>
      </div>
    </div>
  );
}

// ============== B3. Link Building Stats ==============

const statsCards = [
  { number: "154 ", label: "Pieces Of Coverage" },
  { number: "10.2M ", label: "Online Readership" },
  { number: "203K ", label: "Estimated Coverage Views" },
  { number: "34 ", label: "Social Shares" },
  { number: "43", label: "Average Domain Authority" },
  { number: "54 ", label: "Average Domain Rating" },
] as const;

function LinkBuildingStatsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          WellsGroup Link Building Stats
        </h2>
        <div className="flex flex-col gap-[16px] items-center w-full px-[100px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Proven White Hat Strategies That Deliver Measurable Impact
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "At WellsGroup, we apply the same high‑impact, white hat link building services to our clients as we do in our own campaigns. Every tactic is rigorously tested, refined, and optimized before becoming part of your SEO plan — ensuring credibility, compliance, and long‑term growth."
            }
          </p>
        </div>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {statsCards.slice(rowStart, rowStart + 3).map((card) => (
              <article
                key={card.label}
                className="bg-[#333] flex flex-col gap-[12px] items-start p-[25px] rounded-[32px] self-stretch w-[284px]"
              >
                <span
                  className="font-display font-extrabold leading-[1.2] text-[36px] bg-gradient-to-r from-[#d735ff] to-[#008adf] bg-clip-text text-transparent"
                >
                  {card.number}
                </span>
                <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                  {card.label}
                </p>
              </article>
            ))}
          </li>
        ))}
      </ul>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[100px] whitespace-pre-wrap">
        {
          "Every link we secure is part of a larger strategy to boost your site’s credibility, strengthen domain authority, \nand drive sustainable SEO performance."
        }
      </p>
      <GradientCtaButton darkSurface>
        Leverage Link Building Opportunities
      </GradientCtaButton>
    </div>
  );
}

function LinkBuildingDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <WhiteHatServicesBlock />
      <WhiteLabelSolutionsBlock />
      <LinkBuildingStatsBlock />
    </section>
  );
}

// ============== C. SEO Link Building Services — 9+2 cards ==============

const seoServicesRows: ReadonlyArray<
  ReadonlyArray<{ title: string; body: string }>
> = [
  [
    {
      title: "Keyword Analysis & Strategy",
      body: "Extensive keyword research and optimization to secure quality backlinks and attract high‑authority referring domains.",
    },
    {
      title: "Competitor Analysis  ",
      body: "In‑depth review of competitor backlink profiles to uncover high‑impact link opportunities.",
    },
    {
      title: "Backlink Audits   ",
      body: "Comprehensive audits to identify harmful backlinks, protect your site, and strengthen your profile.",
    },
  ],
  [
    {
      title: "Outreach Service",
      body: "Robust relationships with webmasters and industry leaders to expand your backlink strategy.",
    },
    {
      title: "Guest Posts   ",
      body: "Information‑rich content published on authority sites to broaden reach and drive traffic.",
    },
    {
      title: "Niche Edits ",
      body: "White hat placements in existing indexed articles to earn legitimate inbound links.",
    },
  ],
  [
    {
      title: "Brand Mentions",
      body: "Convert unlinked brand mentions into backlinks, building credibility and long‑term relationships.",
    },
    {
      title: "Broken Link Recovery  ",
      body: "Replace broken links with relevant content to reclaim SEO value and drive traffic.",
    },
    {
      title: "Sponsorship Campaigns  ",
      body: "Local sponsorships to strengthen community presence and increase visibility.",
    },
  ],
];

const seoServicesRow4: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Digital Press Releases   ",
    body: "Amplify brand messaging with linkable assets promoted across digital platforms.",
  },
  {
    title: "White Label Blogger Outreach  ",
    body: "Secure sustainable backlinks for agencies with transparent, brandable reporting.",
  },
];

function SeoServiceCard({
  card,
  width,
}: {
  card: { title: string; body: string };
  width?: string;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${
        width ?? "flex-[1_0_0]"
      }`}
    >
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {card.title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {card.body}
      </p>
    </article>
  );
}

function SeoLinkBuildingServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup SEO Link Building Services
          </h2>
          <div className="flex flex-col gap-[16px] items-center w-full px-[100px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              Gain Online Visibility And Unlock Your Ranking Potential
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "WellsGroup helps brands strengthen their SEO foundation with data‑driven link building strategies that improve rankings, boost organic traffic, and establish long‑term credibility."
              }
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-[48px] w-full">
          {seoServicesRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {row.map((card) => (
                <SeoServiceCard key={card.title} card={card} />
              ))}
            </div>
          ))}
          <div className="flex gap-[48px] items-stretch justify-center w-full">
            {seoServicesRow4.map((card) => (
              <SeoServiceCard
                key={card.title}
                card={card}
                width="w-[394.667px]"
              />
            ))}
          </div>
        </div>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup ==============

const whyChooseLinkBuilding = [
  {
    number: "01",
    title: "Comprehensive Website Analysis  ",
    body: "Identify top‑performing pages, fix broken links, and uncover content gaps. We leverage analytics to design link building strategies that attract high‑value referrals.",
  },
  {
    number: "02",
    title: "White Hat Link Building Tactics",
    body: "Avoid risky shortcuts. WellsGroup employs ethical strategies to secure backlinks from authoritative domains, ensuring compliance and long‑term growth.",
  },
  {
    number: "03",
    title: "Human‑Driven AI Insights  ",
    body: "We combine AI‑powered insights with human expertise to uncover untapped opportunities and execute smarter backlink strategies aligned with your brand goals.",
  },
  {
    number: "04",
    title: "No Long‑Term Contracts   ",
    body: "Our flexible, client‑first model means you only stay because of results. Transparent reporting and consistent performance earn your trust month after month.",
  },
  {
    number: "05",
    title: "Link Building Experts",
    body: "Our specialists bring years of experience in SEO‑approved link building methods, ensuring your campaigns meet search engine standards.",
  },
  {
    number: "06",
    title: "Affordable SEO Packages   ",
    body: "Cost‑effective solutions tailored to your industry and growth stage. Every package is designed to deliver measurable ROI and sustainable success.",
  },
] as const;

function WhyChooseLinkBuildingSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full px-[100px]">
            {"Why Choose WellsGroup \nFor Your Link Building Services"}
          </h2>
          <div className="flex flex-col gap-[16px] items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Build Sustainable Organic Growth And Achieve Your Goals
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              {
                "WellsGroup is your trusted digital marketing partner. We deliver a full suite of outreach link building services designed to help you outrank competitors, maximize backlink opportunities, and drive measurable SEO success."
              }
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseLinkBuilding.slice(rowStart, rowStart + 3).map((card) => (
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

export function LinkBuildingBody() {
  return (
    <>
      <LinkBuildingLightBlockA />
      <LinkBuildingDarkBlockB />
      <SeoLinkBuildingServicesSection />
      <WhyChooseLinkBuildingSection />
    </>
  );
}
