/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Services → Digital Marketing body — Figma node 648:32927.
 *
 * Renders 4 stacked cards between PartnerStrip and the FAQ:
 *  1. LIGHT — Why Digital Marketing Matters (video left + 4 bullets right + black pill CTA)
 *  2. DARK flat — WellsGroup Proprietary Tools (4 columns of gradient stat titles + gradient pill CTA)
 *  3. LIGHT rounded — WellsGroup Digital Marketing Services (18 dark service cards in a 6×3 grid + black pill CTA)
 *  4. DARK rounded — Why Choose WellsGroup Digital Marketing (6 numbered cards in 2×3 + gradient pill CTA)
 *
 * Card alternation summary (CTAs): black, gradient, black, gradient.
 */

const bullets = [
  {
    title: "24/7 Brand Presence",
    description: "Market your brand anytime, anywhere, at lower cost.",
  },
  {
    title: "Expanded Reach",
    description: "Engage new audiences while nurturing existing clients.",
  },
  {
    title: "Targeted Campaigns",
    description: "Reach the right customers at the right time.",
  },
  {
    title: "Measurable Results",
    description: "Track ROI and optimize strategies with data.",
  },
] as const;

const proprietaryTools = [
  {
    title: "WellsGroup Score",
    description:
      "Diagnostic tool evaluating 150+ factors for growth opportunities.",
  },
  {
    title: "WellsGroup AI",
    description:
      "AI-powered insights to boost visibility in emerging search environments.",
  },
  {
    title: "WellsGroup Stats",
    description:
      "Real-time dashboard consolidating campaign performance.",
  },
  {
    title: "WellsGroup Local",
    description:
      "Automates local marketing and reputation management.",
  },
] as const;

const services = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Boost rankings with white-hat SEO and AI automation for long-term organic growth.",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    description:
      "Optimize landing pages and payment flows for friction-free journeys.",
  },
  {
    title: "Online Reputation Management",
    description:
      "Proactive monitoring and automated responses to strengthen brand trust.",
  },
  {
    title: "Technical SEO",
    description:
      "Strengthen crawlability, HTTPS, and site structure for better indexing.",
  },
  {
    title: "Link Building",
    description:
      "Earn authority with high-quality backlinks from trusted sources.",
  },
  {
    title: "Web Design & Development",
    description:
      "Build mobile-ready, conversion-focused websites tailored to your goals.",
  },
  {
    title: "Custom Website Design",
    description:
      "ADA-compliant WordPress solutions designed for accessibility and performance.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Data-driven campaigns that grow brand awareness and engagement.",
  },
  {
    title: "PPC Management",
    description:
      "Targeted ads with A/B testing and remarketing to maximize ROI.",
  },
  {
    title: "Video Production",
    description:
      "SEO-optimized video content that captivates and converts.",
  },
  {
    title: "Content Writing",
    description:
      "Keyword-optimized articles and pages crafted to drive conversions.",
  },
  {
    title: "Local SEO",
    description: "Drive hyperlocal leads with precision targeting.",
  },
  {
    title: "Amazon Marketing Services",
    description: "SEO + PPC strategies tailored for Amazon sellers.",
  },
  {
    title: "eCommerce Marketing",
    description:
      "Drive traffic and conversions with targeted eCommerce funnels.",
  },
  {
    title: "Franchise SEO",
    description:
      "Expand reach and consistency across corporate and franchise networks.",
  },
  {
    title: "Email Marketing",
    description:
      "Personalized campaigns that nurture subscribers and build loyalty.",
  },
  {
    title: "eCommerce Web Design",
    description:
      "Accessible, conversion-focused online stores built for scale.",
  },
  {
    title: "Web Hosting",
    description: "Secure hosting with SSL, backups, and unlimited bandwidth.",
  },
] as const;

const whyChoose = [
  {
    number: "01",
    title: "Data-Driven Solutions",
    description: "Strategies built on analytics and measurable outcomes.",
  },
  {
    number: "02",
    title: "Industry Experts",
    description: "Decades of proven expertise across industries.",
  },
  {
    number: "03",
    title: "No Long-Term Commitment",
    description:
      "Flexible services that adapt to your evolving needs.",
  },
  {
    number: "04",
    title: "Human-Driven AI",
    description: "AI insights guided by human expertise for smarter decisions.",
  },
  {
    number: "05",
    title: "Cross-Industry Expertise",
    description: "Success stories across SaaS, eCommerce, BPO, and more.",
  },
  {
    number: "06",
    title: "Competitive Pricing",
    description: "Affordable solutions designed to deliver high ROI.",
  },
] as const;

function ServiceCard({
  service,
}: {
  service: (typeof services)[number];
}) {
  return (
    <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-1 flex-col gap-[12px] items-start min-w-px px-[25px] py-[33px] rounded-[32px] self-stretch">
      <p className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {service.title}
      </p>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {service.description}
      </p>
    </div>
  );
}

function NumberedCard({
  card,
}: {
  card: (typeof whyChoose)[number];
}) {
  return (
    <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-1 flex-col gap-[12px] items-start min-w-px px-[25px] py-[33px] rounded-[32px] self-stretch">
      <div className="h-[48px] relative shrink-0 w-[53.063px]">
        <p className="absolute font-sans font-bold leading-[48px] left-0 text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
          {card.number}
        </p>
      </div>
      <p className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {card.title}
      </p>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {card.description}
      </p>
    </div>
  );
}

export function DigitalMarketingBody() {
  return (
    <>
      {/* CARD 1 — Light: Why Digital Marketing Matters */}
      <div className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
        <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
          <div className="flex flex-1 flex-col gap-[32px] h-[400px] items-start min-w-0">
            <div className="h-[400px] overflow-hidden relative rounded-bl-[48px] rounded-tr-[48px] shrink-0 w-full">
              <video
                className="absolute inset-0 size-full object-cover pointer-events-none"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
              >
                <source src="/videos/why-digital-marketing.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start justify-center min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
              Why Digital Marketing Matters
            </h2>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {`Digital marketing is no longer optional — it’s the foundation of modern business growth.`}
            </p>
            <ul className="flex flex-col gap-[12px] w-full">
              {bullets.map((bullet) => (
                <li key={bullet.title} className="flex gap-[16px] items-start w-full">
                  <img
                    alt=""
                    aria-hidden="true"
                    src={icons.checkGradient}
                    width={20}
                    height={20}
                    className="block size-[20px] shrink-0"
                  />
                  <p className="flex-1 font-sans leading-[1.6] text-[16px] text-[#333]">
                    <span className="font-semibold">{bullet.title}</span>
                    <br />
                    <span className="font-normal">{bullet.description}</span>
                  </p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Grow My Business Now
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* CARD 2 — Dark flat: WellsGroup Proprietary Tools */}
      <div className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2
              className="font-display font-extrabold leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              WellsGroup Proprietary Tools
            </h2>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
              We go beyond traditional strategies with proprietary tools that
              simplify complex marketing decisions.
            </p>
          </div>
          <div className="flex gap-[48px] items-start w-full">
            {proprietaryTools.map((tool) => (
              <div
                key={tool.title}
                className="flex flex-1 flex-col gap-[16px] items-center min-w-px"
              >
                <p className="bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] font-display font-extrabold leading-[1.2] text-[36px] text-center text-transparent w-full">
                  {tool.title}
                </p>
                <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Grow My Leads Now
            </span>
          </button>
        </div>
      </div>

      {/* CARD 3 — Light: WellsGroup Digital Marketing Services (18 cards in 6×3) */}
      <div className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-center text-[#0f0f0f] w-full">
              WellsGroup Digital Marketing Services
            </h2>
            <div className="flex flex-col items-center px-[240px] w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
                Smart Digital Marketing Systems Built for Growth.
                <br />
                From SEO to social media, WellsGroup designs and operates
                marketing systems that deliver measurable results and long-term
                scalability.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-[48px] items-stretch w-full">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
          <button
            type="button"
            className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbfb]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Get Started Now
            </span>
          </button>
        </div>
      </div>

      {/* CARD 4 — Dark rounded: Why Choose WellsGroup Digital Marketing (6 numbered cards in 2×3) */}
      <div className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-center text-white w-full">
              Why Choose WellsGroup Digital Marketing
            </h2>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
              At WellsGroup, digital marketing is engineered as a system — not
              just a set of campaigns.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-[48px] items-stretch w-full">
            {whyChoose.map((card) => (
              <NumberedCard key={card.number} card={card} />
            ))}
          </div>
          <button
            type="button"
            className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Partner With WellsGroup
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
