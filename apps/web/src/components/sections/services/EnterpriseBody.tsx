/**
 * Digital Marketing → Enterprise body — every Figma section between
 * the PartnerStrip and the FAQ for `/services/digital-marketing/enterprise`
 * (Figma node 674:24310). Bundled into a single file the way other
 * service-page bodies are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` — "Why Your Business
 *     Needs Enterprise Digital Marketing": looping video left, intro +
 *     "Key Advantages:" lead-in + 6 title→description-inline bullets,
 *     black CTA "Get My Free Proposal".
 *  B. Dark flat `bg-[#0f0f0f]` — "What's Included In Your Enterprise
 *     Strategy": 3 numbered cards (paragraph-only, no bullets),
 *     gradient CTA "Schedule a Discovery Call".
 *  C. Light card `bg-[#fbfbfb] rounded-[64px]` — services 8-card grid
 *     (2 + 3 + 3 layout, rightmost card of each 3-card row pinned to
 *     `w-[395px]`). Each card carries either a `<ul list-disc>` or a
 *     paragraph body. Black CTA "Get My Free Proposal".
 *  D. Dark rounded `bg-[#0f0f0f] rounded-[64px]` — Why Choose: 6
 *     numbered cards (3×2, all `flex-1`), gradient CTA "Partner With
 *     WellsGroup".
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A. Why Your Business Needs Enterprise Digital Marketing ==============

const enterpriseAdvantages = [
  "Scalability → Systems that grow with your customer base.",
  "Data-Driven Insights → Analytics and research inform every decision.",
  "Global Reach → Expand across borders with omnichannel campaigns.",
  "Enterprise Lead Generation → Tailored strategies for high-quality leads.",
  "Brand Consistency → Unified messaging across all touchpoints.",
  "Laser-Focused Targeting → Precision targeting to maximize ROI.",
] as const;

function WhyEnterpriseSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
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
            <source src="/videos/why-enterprise.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Why Your Business Needs Enterprise Digital Marketing
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Expanding a large enterprise requires more than fragmented
            campaigns. WellsGroup ensures every department, channel, and
            customer touchpoint is aligned under one unified system.
          </p>
          <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
            Key Advantages:
          </p>
          {/* Single-semibold-line bullet pattern (title → description on
              one wrapped line, uniform weight) — same as the Strategy
              Development "Why You Need Strategy First" + Franchise
              "Why Matters" sections. */}
          <ul className="flex flex-col gap-[12px] w-full">
            {enterpriseAdvantages.map((item) => (
              <li key={item} className="flex gap-[16px] items-center w-full">
                <div className="block shrink-0">
                  <GradientCheckIcon />
                </div>
                <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                  {item}
                </p>
              </li>
            ))}
          </ul>
          <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== B. What's Included In Your Enterprise Strategy ==============

const strategySteps = [
  {
    number: "01",
    title: "Scorecard & Recommendations",
    body:
      "A comprehensive benchmarking tool that evaluates your brand's performance across six critical areas: brand presence, content engagement, team capacity, technology integration, lead sources, and success measurement. This scorecard highlights strengths, uncovers gaps, and sets the foundation for strategic decision-making.",
  },
  {
    number: "02",
    title: "Solutions & Plan",
    body:
      "A phased, actionable roadmap tailored to your enterprise goals. Each step is prioritized to maximize impact, minimize risk, and ensure smooth execution across departments.",
  },
  {
    number: "03",
    title: "Worksheet & Investment",
    body:
      "A clear breakdown of how each channel contributes to your objectives, paired with transparent investment requirements. This ensures stakeholders understand the ROI potential and resource allocation at every stage.",
  },
] as const;

function EnterpriseStrategySection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            {"What's Included In Your Enterprise Strategy"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            When you partner with WellsGroup, you receive:
          </p>
        </div>
        <ul className="flex gap-[48px] items-stretch justify-center w-full">
          {strategySteps.map((step) => (
            <li key={step.number} className="flex flex-1">
              <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
                <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
                  {step.number}
                </span>
                <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-white">
                  {step.title}
                </h3>
                <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                  {step.body}
                </p>
              </article>
            </li>
          ))}
        </ul>
        <GradientCtaButton>Schedule a Discovery Call</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. Enterprise Marketing Services (8 cards) ==============

type ServiceCard = {
  number: string;
  title: string;
  /** Either a single-paragraph body or a bulleted list of strings. */
  body: { kind: "paragraph"; text: string } | { kind: "bullets"; items: readonly string[] };
};

const enterpriseServices: readonly ServiceCard[] = [
  {
    number: "01",
    title: "Enterprise SEO",
    body: {
      kind: "bullets",
      items: [
        "Hyper-Local SEO → Location-specific keywords and content.",
        "Technical SEO → Fix site speed, indexing, and mobile usability.",
        "Link Building → Authority-driven backlinks.",
        "Reputation Management → Monitor and improve brand trust.",
        "Conversion Rate Optimization → Optimize landing pages and checkout flows.",
      ],
    },
  },
  {
    number: "02",
    title: "Enterprise Web Design & Development",
    body: {
      kind: "bullets",
      items: [
        "eCommerce Web Design → Interactive, responsive online stores.",
        "Custom Website Design → Tailored, ADA-compliant websites.",
        "Web Hosting → Secure, scalable hosting solutions.",
      ],
    },
  },
  {
    number: "03",
    title: "Enterprise Social Media Marketing",
    body: {
      kind: "paragraph",
      text:
        "Engage with your target audience and build brand loyalty through social media. Our enterprise digital marketing company helps you establish a strong presence on popular platforms like Meta (previously Facebook), X (previously Twitter), Instagram and LinkedIn.",
    },
  },
  {
    number: "04",
    title: "Enterprise Paid Media",
    body: {
      kind: "bullets",
      items: [
        "PPC Management → Keyword research, bidding, and ROI tracking.",
        "Display Marketing → Banner ads, video ads, and remarketing.",
      ],
    },
  },
  {
    number: "05",
    title: "Enterprise Content Marketing",
    body: {
      kind: "bullets",
      items: [
        "Research-driven articles, blogs, and resources.",
        "Video Marketing → Professional video production optimized for SEO.",
      ],
    },
  },
  {
    number: "06",
    title: "Enterprise eCommerce Marketing",
    body: {
      kind: "bullets",
      items: [
        "Organic + paid strategies to increase online sales.",
        "Amazon Marketing Services → Optimized listings, sponsored ads, and storefront design.",
      ],
    },
  },
  {
    number: "07",
    title: "Site Location & Subdomain Management",
    body: {
      kind: "bullets",
      items: [
        "City page creation for hyper-local visibility.",
        "Subdomain testing for paid media flexibility.",
      ],
    },
  },
  {
    number: "08",
    title: "Analytics & Performance Measurement",
    body: {
      kind: "bullets",
      items: [
        "Track KPIs, conversions, and anomalies.",
        "Call Tracking → Monitor call quality and lead sources.",
      ],
    },
  },
];

function ServiceCardComponent({
  card,
  fixedWidth = false,
}: {
  card: ServiceCard;
  fixedWidth?: boolean;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${
        fixedWidth ? "shrink-0 w-[395px]" : "flex-1"
      }`}
    >
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
        {card.number}
      </span>
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {card.title}
      </h3>
      {card.body.kind === "bullets" ? (
        <ul className="list-disc ms-[21px] flex flex-col gap-[6px]">
          {card.body.items.map((bullet) => (
            <li
              key={bullet}
              className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]"
            >
              {bullet}
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
          {card.body.text}
        </p>
      )}
    </article>
  );
}

function EnterpriseServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          {/* Figma node 674:27217 reads "WellsGroup Franchise Marketing
              Services" verbatim — a copy/paste error from the Franchise
              page. Rendering "Enterprise" so the heading matches the
              section's actual content; revert the literal string if the
              design team confirms they want the Figma typo. The
              subtitle's "every franchise location" wording was likewise
              corrected to "every enterprise market" for consistency. */}
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup Enterprise Marketing Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            We unify customer journeys across every enterprise market with
            modular, scalable systems.
          </p>
        </div>
        {/* Figma layout: row 1 = 2 cards (01 + 02 fixed-width); rows 2 +
            3 = 3 cards each, with the rightmost card pinned to 395px so
            the visual rhythm stays consistent across rows of different
            counts. Same shape as the Franchise services grid. */}
        <div className="flex flex-col gap-[48px] w-full">
          <div className="flex gap-[48px] items-stretch w-full">
            <ServiceCardComponent card={enterpriseServices[0]} />
            <ServiceCardComponent card={enterpriseServices[1]} fixedWidth />
          </div>
          <div className="flex gap-[48px] items-stretch w-full">
            <ServiceCardComponent card={enterpriseServices[2]} />
            <ServiceCardComponent card={enterpriseServices[3]} />
            <ServiceCardComponent card={enterpriseServices[4]} fixedWidth />
          </div>
          <div className="flex gap-[48px] items-stretch w-full">
            <ServiceCardComponent card={enterpriseServices[5]} />
            <ServiceCardComponent card={enterpriseServices[6]} />
            <ServiceCardComponent card={enterpriseServices[7]} fixedWidth />
          </div>
        </div>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup For Enterprise Marketing Services? ==============

const enterpriseWhyChoose = [
  {
    number: "01",
    title: "Tailored Solutions",
    body:
      "Every enterprise has unique challenges. We design custom strategies aligned with your specific goals, industry, and growth stage.",
  },
  {
    number: "02",
    title: "Marketing Automation",
    body:
      "Reduce manual tasks and free your teams to focus on innovation. Our automation systems streamline workflows, ensuring efficiency at scale.",
  },
  {
    number: "03",
    title: "Real-Time Insights",
    body:
      "Access live dashboards that empower quick decision-making, campaign adjustments, and proactive responses to market shifts.",
  },
  {
    number: "04",
    title: "Advanced Analytics",
    body:
      "We track KPIs across every channel, turning complex data into actionable insights that drive higher ROI.",
  },
  {
    number: "05",
    title: "Omnichannel Approach",
    body:
      "Customers expect seamless experiences. We unify touchpoints across web, mobile, social, and paid media to deliver consistent engagement.",
  },
  {
    number: "06",
    title: "Creative Minds",
    body:
      "Our designers, copywriters, and videographers craft high-impact assets that resonate emotionally while performing technically.",
  },
] as const;

function WhyChooseEnterpriseSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            <span className="block">Why Choose WellsGroup For</span>
            <span className="block">Enterprise Marketing Services?</span>
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
            {"Your enterprise deserves more than generic campaigns — it needs a system that balances creativity with analytics, and scale with precision. WellsGroup delivers exactly that."}
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {enterpriseWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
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

export function EnterpriseBody() {
  return (
    <>
      <WhyEnterpriseSection />
      <EnterpriseStrategySection />
      <EnterpriseServicesSection />
      <WhyChooseEnterpriseSection />
    </>
  );
}
