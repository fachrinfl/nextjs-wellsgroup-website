/* eslint-disable @next/next/no-img-element */
/**
 * AI SEO body — every Figma section between the PartnerStrip and the
 * FAQ for `/services/search-engine-optimization/ai-seo` (Figma node
 * 720:17561).
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` with `gap-[100px]`
 *     between THREE stacked sub-blocks:
 *      A1. Build Your Presence in AI Search — looping video left,
 *          intro + "WellsGroup AI SEO helps you:" lead-in + 3
 *          stacked title/description bullets, black CTA "Unlock My
 *          Digital Potential".
 *      A2. Generative Engine Optimization (GEO) — 2-column row
 *          (heading left, intro paragraphs + 3 single-line semibold
 *          bullets + black CTA right). NO image.
 *      A3. WellsGroup AI SEO Capabilities — 4 horizontal rows
 *          stacked vertically (NOT cards in a row). Each row: big
 *          number left + outlined-circle icon + heading middle +
 *          intro paragraph + bulleted list right. Centered black CTA
 *          "Grow My Leads Now" below.
 *  B. Dark `bg-[#0f0f0f] py-[100px]` — SEO and GEO: What You Need to
 *     Know: 3 dark cards (all identical, NOT a comparison) with
 *     numbered 01/02/03 + heading + paragraph. Gradient CTA
 *     "Make My Content AI-Ready".
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup AI SEO
 *     Services: 9 dark cards in a 3×3 grid (paragraph-only). Black
 *     CTA "Get My Free Proposal".
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` — Why Choose
 *     WellsGroup for AI SEO?: 6 numbered cards in 3×2. Gradient CTA
 *     "Partner With WellsGroup".
 */

import { icons } from "@/lib/icons";
import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Build Your Presence in AI Search ==============

const buildPresenceBullets: readonly { title: string; description: string }[] =
  [
    {
      title: "Stay Discoverable",
      description: "Ensure your brand appears in AI-generated answers.",
    },
    {
      title: "Capture Traffic",
      description: "Optimize for zero-click search experiences.",
    },
    {
      title: "Build Authority",
      description: "Strengthen topical relevance and trust signals.",
    },
  ];

function StackedBulletItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <li className="flex gap-[16px] items-start">
      <div className="block shrink-0 pt-[3px]">
        <GradientCheckIcon />
      </div>
      <div className="flex-1 min-w-px">
        <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
          {title}
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {description}
        </p>
      </div>
    </li>
  );
}

function BuildPresenceBlock() {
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
          <source
            src="/videos/build-presence-ai-search.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Build Your Presence in AI Search
        </h2>
        <div className="flex flex-col gap-[12px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            AI-powered search tools and large language models (LLMs) such as
            Gemini, ChatGPT, Google AI Mode, and AI Overviews are transforming
            how users discover information. Instead of clicking through
            websites, users now receive multimodal, conversational answers
            directly from AI.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            To remain visible, your business must evolve alongside these
            advancements. WellsGroup AI SEO helps you:
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {buildPresenceBullets.map((item) => (
            <StackedBulletItem
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </ul>
        <BlackCtaButton>Unlock My Digital Potential</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. GEO - The Best Approach for AI Visibility ==============

const geoRiskBullets = [
  "Being invisible in Google AI Mode and AI Overviews.",
  "Missing citations in ChatGPT and Gemini search.",
  "Falling behind competitors building topical authority.",
] as const;

function GeoApproachBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        Generative Engine Optimization (GEO) - The Best Approach for AI
        Visibility
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[12px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Generative Engine Optimization combines SEO best practices with
            AI-driven strategies to maximize discoverability. Instead of
            relying solely on keywords, GEO focuses on context, user intent,
            and conversational responses.
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Without GEO, your brand risks:
          </p>
        </div>
        {/* Single-line semibold bullets — no separate description, the
            whole bullet reads as one Inter SemiBold 16 line. */}
        <ul className="flex flex-col gap-[12px] w-full">
          {geoRiskBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-start w-full">
              <div className="block shrink-0 pt-[3px]">
                <GradientCheckIcon />
              </div>
              <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </p>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Build My AI Visibility Strategy</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A3. AI SEO Capabilities (4 horizontal rows) ==============

type CapabilityRow = {
  number: string;
  title: string;
  iconSrc: string;
  intro: string;
  bullets: readonly string[];
};

const capabilities: readonly CapabilityRow[] = [
  {
    number: "01",
    title: "AI Mode",
    iconSrc: icons.aiModeIcon,
    intro:
      "Powered by Gemini, AI Mode synthesizes information into personalized answers. WellsGroup boosts visibility through:",
    bullets: [
      "Passage-level content optimization",
      "Conversational query targeting",
      "Semantic SEO implementation",
      "Schema markup optimization",
    ],
  },
  {
    number: "02",
    title: "AI Overviews",
    iconSrc: icons.aiOverviewsIcon,
    intro:
      "Featured in over 65% of Google searches, AI Overviews display summaries above organic results. WellsGroup ensures your content is cited by focusing on:",
    bullets: [
      "Content optimization",
      "Technical SEO",
      "Listings management",
      "Digital PR and reputation management",
    ],
  },
  {
    number: "03",
    title: "ChatGPT Search",
    iconSrc: icons.chatgptSearchIcon,
    intro:
      "ChatGPT relies on Bing APIs to deliver conversational answers. WellsGroup enhances your ChatGPT visibility with:",
    bullets: [
      "Bing optimization",
      "AI-optimized content creation",
      "Targeted link building",
      "Social media brand management",
    ],
  },
  {
    number: "04",
    title: "Gemini Search",
    iconSrc: icons.geminiSearchIcon,
    intro:
      "Gemini powers Google's AI ecosystem. WellsGroup implements growth-focused strategies including:",
    bullets: [
      "Intent matching",
      "Technical SEO",
      "Citations management",
      "Reputation building",
    ],
  },
];

function CapabilityRowItem({ row }: { row: CapabilityRow }) {
  return (
    <div className="border-b border-[#a0a7b8] flex gap-[48px] items-center pb-[24px] w-full last:border-b-0 last:pb-0">
      {/* Region 1: number, fixed 300px wide column */}
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#333] w-[300px] shrink-0">
        {row.number}
      </span>
      {/* Region 2: outlined circle + heading */}
      <div className="flex flex-1 gap-[24px] items-center min-w-px">
        <div className="border border-[#0f0f0f] flex items-center justify-center rounded-[64px] shrink-0 size-[64px]">
          <img
            alt=""
            aria-hidden="true"
            src={row.iconSrc}
            className="block size-[24px]"
          />
        </div>
        <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-[#0f0f0f]">
          {row.title}
        </h3>
      </div>
      {/* Region 3: intro paragraph + bullet list */}
      <div className="flex flex-col flex-1 gap-[8px] min-w-px">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {row.intro}
        </p>
        <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
          {row.bullets.map((bullet) => (
            <li
              key={bullet}
              className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]"
            >
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AiSeoCapabilitiesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup AI SEO Capabilities
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          Harness advanced AI strategies and proprietary tools to maximize
          visibility, strengthen authority, and ensure your brand thrives
          across intelligent search platforms.
        </p>
      </div>
      <div className="flex flex-col gap-[24px] w-full">
        {capabilities.map((row) => (
          <CapabilityRowItem key={row.number} row={row} />
        ))}
      </div>
      <BlackCtaButton>Grow My Leads Now</BlackCtaButton>
    </div>
  );
}

function BuildPresenceAndGeoAndCapabilitiesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <BuildPresenceBlock />
      <GeoApproachBlock />
      <AiSeoCapabilitiesBlock />
    </section>
  );
}

// ============== B. SEO and GEO: What You Need to Know ==============

const seoGeoCards = [
  {
    number: "01",
    title: "Search Engine Optimization (SEO)",
    body:
      "SEO is the process of optimizing your website and content to increase visibility, drive organic traffic, and boost your rankings on search engines. The higher your search rankings, the more traffic flows to your website.",
  },
  {
    number: "02",
    title: "Search Generative Experience (SGE)",
    body:
      "SGE uses generative artificial intelligence to provide users with quick, contextual, and highly relevant responses — often without requiring clicks on individual web pages. This means your content must be optimized to appear in AI-driven summaries.",
  },
  {
    number: "03",
    title: "Generative Engine Optimization (GEO)",
    body:
      "GEO combines SEO best practices with an understanding of generative AI. It aligns strategies with the expectations of AI-powered search engines, ensuring your content is discovered, cited, and favorably ranked in AI-generated answers.",
  },
] as const;

function SeoAndGeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        {/* Header is LEFT-aligned per Figma — H2 sits at the same x as
            the leftmost card. */}
        <div className="flex flex-col gap-[24px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
            SEO and GEO: What You Need to Know
          </h2>
          <div className="flex flex-col gap-[12px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              Create Content That Resonates With Both Humans and Machines
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {"SEO is no longer just about ranking in the top search results — it's about earning visibility within AI-generated search experiences. WellsGroup helps you adapt to this new landscape by combining traditional SEO with AI-driven GEO strategies."}
            </p>
          </div>
        </div>
        <ul className="flex gap-[32px] items-stretch justify-center w-full">
          {seoGeoCards.map((card) => (
            <li key={card.number} className="flex flex-1">
              <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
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
            </li>
          ))}
        </ul>
        <GradientCtaButton>Make My Content AI-Ready</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. WellsGroup AI SEO Services (9 cards) ==============

const aiSeoServices = [
  {
    title: "Generative AI Research & Analysis",
    body:
      "WellsGroup leverages advanced tools to conduct in-depth market research, AI SEO audits, and trend analysis. By understanding your target audience through data-driven insights, we launch generative engine optimization strategies that deliver measurable results.",
  },
  {
    title: "AI-Optimized Content Writing",
    body:
      "Our team crafts compelling content that strengthens your brand's E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness). Using advanced answer engine optimization (AEO) strategies, we improve user experience and align with Google AI search algorithms and other LLMs.",
  },
  {
    title: "Keyword Research & Optimization",
    body:
      "We optimize content for both humans and AI search tools such as AI Overviews and AI Mode. WellsGroup GEO experts identify high-impact keywords and phrases to drive organic growth in generative search.",
  },
  {
    title: "Creative Media Production",
    body:
      "Our creative team collaborates with GEO specialists to produce videos, graphics, and interactive elements that capture audience interest and increase opportunities to appear in AI-generated responses.",
  },
  {
    title: "Online Review Generation",
    body:
      "We use advanced reputation management software to generate positive reviews across platforms, boosting generative search visibility. WellsGroup also manages local listings to ensure accurate, up-to-date information.",
  },
  {
    title: "Link Building",
    body:
      "Our team develops strategic partnerships and creates valuable content that naturally attracts authoritative backlinks, strengthening your website's authority in AI search.",
  },
  {
    title: "User Behavior Analytics",
    body:
      "We analyze user behavior patterns to understand how visitors interact with your site. These insights guide targeted GEO and AEO improvements that boost visibility, engagement, and conversions.",
  },
  {
    title: "User Experience Testing",
    body:
      "WellsGroup ensures your website performs well in generative search and delivers seamless user experiences. Advanced testing software identifies usability issues and closes experience gaps.",
  },
  {
    title: "Technical SEO",
    body:
      "We ensure your site meets all technical requirements for AI search engines. Our strategies include AI SEO audits, competitor analysis, speed optimization, and structured data markup to influence Google AI Overviews.",
  },
] as const;

function AiSeoServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup AI SEO Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Ensure Success With More Intelligent Search Models
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {aiSeoServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup for AI SEO? ==============

const aiSeoWhyChoose = [
  {
    number: "01",
    title: "In-House Content Specialists",
    body:
      "Skilled writers producing AI-optimized content aligned with generative search intent.",
  },
  {
    number: "02",
    title: "Affordable Pricing",
    body: "Flexible packages for businesses of any size, ensuring maximum ROI.",
  },
  {
    number: "03",
    title: "Client-Centric Approach",
    body:
      "Open communication and personalized GEO solutions tailored to your goals.",
  },
  {
    number: "04",
    title: "Expertise and Experience",
    body:
      "A team with extensive digital marketing and generative AI knowledge.",
  },
  {
    number: "05",
    title: "No Long-Term Commitment",
    body: "Scale services based on outcomes, not restrictive contracts.",
  },
  {
    number: "06",
    title: "Data-Driven Insights and Reporting",
    body:
      "Advanced analytics tools provide detailed reports and actionable insights.",
  },
] as const;

function WhyChooseAiSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup for AI SEO?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {"Drive Website Traffic and Maximize Your ROI\nPartnering with WellsGroup means working with a team that blends innovation, expertise, and a client-centric approach."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {aiSeoWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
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

export function AiSeoBody() {
  return (
    <>
      <BuildPresenceAndGeoAndCapabilitiesSection />
      <SeoAndGeoSection />
      <AiSeoServicesSection />
      <WhyChooseAiSeoSection />
    </>
  );
}
