/**
 * Technical SEO body — every Figma section between the PartnerStrip
 * and the FAQ for `/services/search-engine-optimization/technical-seo`
 * (Figma node 722:14760).
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` with `gap-[100px]`
 *     between TWO sub-blocks:
 *      A1. Remove Barriers to Better Search Performance — looping
 *          video left, intro paragraph + 3 stacked title/description
 *          bullets (Site Speed Optimization / Error Resolution / Site
 *          Architecture), black CTA "Fix My SEO Issues".
 *      A2. Why Technical SEO Matters — 2-column row (heading + body
 *          left, 3 stacked bullets + black CTA right).
 *  B. Dark `bg-[#0f0f0f]` flat — WellsGroup Proprietary Technical SEO
 *     Tools: 4 numbered cards, gradient CTA "Learn About Our
 *     Technical SEO Tools".
 *  C. Light `bg-[#fbfbfb] rounded-[64px]` — WellsGroup Technical SEO
 *     Services: 9 dark cards in a 3×3 grid, black CTA "Get My Free
 *     Proposal".
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` — Why Choose
 *     WellsGroup Technical SEO?: 6 numbered cards in 3×2, gradient
 *     CTA "Partner With WellsGroup".
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Remove Barriers ==============

const removeBarriersBullets: readonly { title: string; description: string }[] = [
  {
    title: "Site Speed Optimization",
    description: "Faster load times for better user experience.",
  },
  {
    title: "Error Resolution",
    description: "Fix broken links, duplicate content, and crawl errors.",
  },
  {
    title: "Site Architecture",
    description:
      "Clear, logical structures that improve indexing and rankings.",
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

function RemoveBarriersBlock() {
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
          <source src="/videos/why-technical-seo.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          <span className="block">Remove Barriers to Better</span>
          <span className="block">Search Performance</span>
        </h2>
        <div className="flex flex-col gap-[12px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"Every second of delay in page load increases bounce rates and reduces conversions. WellsGroup Technical SEO Services are designed to eliminate these barriers by optimizing your site's technical foundation."}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            We address critical issues such as:
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {removeBarriersBullets.map((item) => (
            <StackedBulletItem
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </ul>
        <BlackCtaButton>Fix My SEO Issues</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Why Technical SEO Matters ==============

const whyTechnicalSeoBullets: readonly {
  title: string;
  description: string;
}[] = [
  {
    title: "Prevent Penalties",
    description:
      "Avoid ranking drops caused by poor site structure or redirects.",
  },
  {
    title: "Improve User Experience",
    description:
      "Optimize mobile performance, AMP, robots.txt, and XML sitemaps.",
  },
  {
    title: "Enhance Website Performance",
    description:
      "Reduce bounce rates and increase conversions with faster load times.",
  },
];

function WhyTechnicalSeoMattersBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[24px] items-start max-w-[672px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Why Technical SEO Matters
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Technical SEO ensures your website complies with search engine
          guidelines, making it easy to crawl, index, and rank.
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <ul className="flex flex-col gap-[12px] w-full">
          {whyTechnicalSeoBullets.map((item) => (
            <StackedBulletItem
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </ul>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

function RemoveBarriersAndWhyMattersSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <RemoveBarriersBlock />
      <WhyTechnicalSeoMattersBlock />
    </section>
  );
}

// ============== B. Proprietary Technical SEO Tools ==============

const technicalSeoTools = [
  {
    number: "01",
    title: "WellsScore",
    body: "Audit 150+ technical factors to uncover growth opportunities.",
  },
  {
    number: "02",
    title: "WellsStats",
    body:
      "Unified dashboard for complete visibility into technical SEO performance.",
  },
  {
    number: "03",
    title: "WellsAI",
    body:
      "AI-driven monitoring to prepare your content for AI-powered search.",
  },
  {
    number: "04",
    title: "WellsLocal",
    body:
      "Automate local SEO and reputation management across multiple locations.",
  },
] as const;

function ProprietaryTechnicalToolsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        {/* Header is LEFT-aligned, matching the Local SEO + Web Hosting
            "tools" sections — H2 sits at the same x as the leftmost
            card below. Cards stay centered as a row. */}
        <div className="flex flex-col gap-[24px] items-start w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
            WellsGroup Proprietary Technical SEO Tools
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            We leverage exclusive tools to deliver smarter insights and faster
            fixes:
          </p>
        </div>
        <ul className="flex gap-[32px] items-stretch justify-center w-full">
          {technicalSeoTools.map((tool) => (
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
        <GradientCtaButton>Learn About Our Technical SEO Tools</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. Technical SEO Services (9 cards) ==============

const technicalSeoServices = [
  {
    title: "Technical SEO Audit",
    body:
      "A comprehensive review of site speed, mobile readiness, crawl errors, and architecture to uncover hidden issues.",
  },
  {
    title: "Competitor Analysis",
    body:
      "Benchmark competitor strategies and identify opportunities to gain a competitive edge.",
  },
  {
    title: "Keyword Research",
    body:
      "Discover high-performing search terms that align with your technical optimization goals.",
  },
  {
    title: "Meta Data Analysis",
    body:
      "Optimize meta tags, alt attributes, and robots directives to improve visibility.",
  },
  {
    title: "Image Optimization",
    body:
      "Reduce file sizes and enhance site speed without compromising quality.",
  },
  {
    title: "Website Migration",
    body:
      "Execute SEO-friendly migration plans to preserve traffic and rankings.",
  },
  {
    title: "Speed Optimization",
    body:
      "Implement compression, caching, CDNs, and server improvements for faster performance.",
  },
  {
    title: "Structured Data Markup",
    body: "Apply schema markup for better crawlability and rich snippets.",
  },
  {
    title: "Penalty Recovery",
    body:
      "Identify and resolve Google penalties to restore visibility and trust.",
  },
] as const;

function TechnicalSeoServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Technical SEO Services
          </h2>
          <div className="flex flex-col gap-[16px] items-center text-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              Actionable Strategies For Profitable Online Campaigns
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {"At WellsGroup, Technical SEO is more than fixing errors — it's about building a resilient foundation that supports long-term growth. Our strategies are designed to remove barriers, enhance performance, and ensure your site is fully optimized for both users and search engines."}
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {technicalSeoServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup Technical SEO? ==============

const technicalSeoWhyChoose = [
  {
    number: "01",
    title: "Human-Driven AI",
    body: "AI insights guided by expert consultants for smarter decisions.",
  },
  {
    number: "02",
    title: "Certified Specialists",
    body:
      "Google-certified professionals managing your project end-to-end.",
  },
  {
    number: "03",
    title: "No Long-Term Contracts",
    body:
      "Flexibility to scale based on performance, not restrictive agreements.",
  },
  {
    number: "04",
    title: "Analytics & Reporting",
    body:
      "Transparent dashboards and monthly consultations to keep you informed.",
  },
  {
    number: "05",
    title: "Goal-Oriented Strategy",
    body:
      "Solutions aligned with your business objectives and growth targets.",
  },
  {
    number: "06",
    title: "Affordable Solutions",
    body: "Prioritized fixes that deliver maximum ROI within your budget.",
  },
] as const;

function WhyChooseTechnicalSeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Technical SEO?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {"Systems That Strengthen Your Site And Scale Your Growth\nPartnering with WellsGroup means working with a team that blends technical expertise, AI-driven insights, and a goal-oriented approach to deliver measurable results."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {technicalSeoWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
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

export function TechnicalSeoBody() {
  return (
    <>
      <RemoveBarriersAndWhyMattersSection />
      <ProprietaryTechnicalToolsSection />
      <TechnicalSeoServicesSection />
      <WhyChooseTechnicalSeoSection />
    </>
  );
}
