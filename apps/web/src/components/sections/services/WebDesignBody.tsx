/* eslint-disable @next/next/no-img-element */
import { icons } from "@/lib/icons";

/**
 * Services → Web Design & Development body — Figma node 612:16177.
 *
 * Renders all 4 stacked cards between the PartnerStrip and the FAQ:
 *
 *  1. LIGHT card `bg-[#fbfbfb] rounded-[64px]` — "A Website Is Not a
 *     Marketing Asset…" (text-text 2-col with black pill CTA)
 *     + "The Difference Between Design and Systems Engineering"
 *     (video-left + text-right with black pill CTA).
 *  2. DARK card `bg-[#0f0f0f]` with **asymmetric `rounded-bl-[48px]
 *     rounded-tr-[48px]`** corners — "Our Approach to Website
 *     Architecture" (centered heading + 3 columns) +
 *     "Integration with Business Workflows" (text-text 2-col, no CTA)
 *     + "Building for Content and Management" (centered + gradient
 *     pill CTA).
 *  3. LIGHT card `bg-[#fbfbfb] rounded-[64px]` — "Long-Term Operation
 *     and Maintenance" (centered heading + 4 numbered cards + closing
 *     copy) + "Why Technical Excellence Matters for SEO" (text-text
 *     2-col with black pill CTA).
 *  4. DARK card `bg-[#0f0f0f] rounded-[64px]` (symmetric) — "Technical
 *     Foundations That Drive Visibility" (video-left + text-right
 *     with bullet list) + "Serving Complex Business Needs"
 *     (text-text 2-col, no CTA) + "A Partnership for Digital Growth"
 *     (centered intro + 2 cards + gradient pill CTA).
 */

const approachColumns = [
  {
    title: "Speed and Performance Optimization ",
    description:
      "Website speed directly impacts user retention and search engine rankings. We optimize every layer of the site, from server-side configurations to front-end delivery. This includes efficient code structures, optimized asset loading, and the use of content delivery networks (CDNs). We ensure that the system remains fast even as more content and users are added. ",
    iconSrc: icons.wdSpeed,
  },
  {
    title: "Scalability and Growth Readiness ",
    description:
      "A business in 2022 and beyond must be prepared for rapid change. We build websites with a modular structure, allowing new features or sections to be added without rewriting the entire foundation. Whether you are expanding your service lines or entering new international markets, the technical infrastructure will support that growth without requiring a complete rebuild. ",
    iconSrc: icons.wwaOperationalOwnership,
  },
  {
    title: "Security and Data Integrity ",
    description:
      "Security is not an afterthought in our development process. We implement industry-standard security protocols to protect both the business and its users. This includes secure data encryption, robust authentication methods, and regular system updates. By building secure foundations, we reduce the risk of downtime and data breaches that can damage a company’s reputation. ",
    iconSrc: icons.wwaScalableInfrastructure,
  },
] as const;

const supportCards = [
  {
    number: "01",
    body: "Continuous performance monitoring to identify and resolve bottlenecks. ",
  },
  {
    number: "02",
    body: "Regular security audits and software updates. ",
  },
  {
    number: "03",
    body: "Technical support for internal teams managing the site. ",
  },
  {
    number: "04",
    body: "Ongoing optimizations based on real user data and feedback. ",
  },
] as const;

const visibilityBulletsCol1 = [
  "Mobile-first responsiveness.",
  "Proper use of header tags and metadata. ",
  "Fast page load times (Core Web Vitals). ",
];
const visibilityBulletsCol2 = [
  "Secure HTTPS connections. ",
  "Logical internal linking structures. ",
];

function ApproachColumn({
  column,
}: {
  column: (typeof approachColumns)[number];
}) {
  return (
    <div className="flex flex-1 flex-col gap-[16px] items-center min-w-px">
      <div className="border border-[#a0a7b8] border-solid flex items-center justify-center relative rounded-[64px] shrink-0 size-[64px]">
        <img
          alt=""
          aria-hidden="true"
          src={column.iconSrc}
          width={24}
          height={24}
          className="block size-[24px]"
        />
      </div>
      <p className="font-display font-extrabold leading-[28px] text-[20px] text-center text-white w-full">
        {column.title}
      </p>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
        {column.description}
      </p>
    </div>
  );
}

function VisibilityBullet({ label }: { label: string }) {
  return (
    <div className="flex gap-[16px] items-center w-full">
      <img
        alt=""
        aria-hidden="true"
        src={icons.checkGradient}
        width={20}
        height={20}
        className="block size-[20px] shrink-0"
      />
      <p className="flex-[1_0_0] font-sans font-semibold leading-[1.6] min-w-px text-[16px] text-[#a0a7b8]">
        {label}
      </p>
    </div>
  );
}

export function WebDesignBody() {
  return (
    <>
      {/* CARD 1 — Light: Marketing Asset + Difference Between Design */}
      <div className="bg-[#fbfbfb] flex flex-col gap-[84px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
        {/* 1a. A Website Is Not a Marketing Asset. It Is Infrastructure. */}
        <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
          <div className="flex flex-1 max-w-[672px] flex-col items-start min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
              A Website Is Not a Marketing Asset. It Is Infrastructure.
            </h2>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {`We do not view a website as a standalone marketing asset. Instead, we treat it as a core component of a company’s broader digital ecosystem. Our focus remains on technical integrity, high-performance architecture, and the long-term maintainability of the code. This approach ensures that the platforms we build remain functional, secure, and efficient years after the initial deployment. `}
            </p>
            <button
              type="button"
              className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Book a System Consultation
              </span>
            </button>
          </div>
        </div>

        {/* 1b. The Difference Between Design and Systems Engineering */}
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
                <source src="/videos/web-design-difference.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start justify-center min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px]">
              The Difference Between Design and Systems Engineering
            </h2>
            <div className="flex flex-col gap-[16px] items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                Most traditional agencies focus on the visual layer of a website. While aesthetics is important for brand representation, the success of a digital system depends on what happens beneath the surface. At WellsGroup, we prioritize systems engineering. This means we focus on how the website handles traffic, how it integrates with internal databases, and how easily it can be updated as business requirements change.
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
                Building operations requires a different mindset. We consider the total cost of ownership and the operational reliability of the platform. A website that is difficult to update or prone to breaking during high traffic is a liability. By applying rigorous engineering standards from the start, we turn the website into a predictable and scalable asset.
              </p>
            </div>
            <button
              type="button"
              className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Get My Free Proposal
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* CARD 2 — Dark with asymmetric corners: Approach + Integration + Building */}
      <div className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center overflow-clip py-[100px] rounded-bl-[48px] rounded-tr-[48px] w-full">
        {/* 2a. Our Approach to Website Architecture */}
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2
              className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              {"Our Approach to Website Architecture "}
            </h2>
            <div className="flex flex-col items-center w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
                {`Every system we build starts with a clear understanding of operational goals. We do not use generic templates or bloated plugins that `}
                <br />
                {`slow down performance and create security risks. Instead, we build modular, clean architectures designed for specific business needs. `}
                <br />
                {`Our development process is guided by several core technical principles`}
              </p>
            </div>
          </div>
          <div className="flex gap-[48px] items-start w-full">
            {approachColumns.map((column) => (
              <ApproachColumn key={column.title} column={column} />
            ))}
          </div>
        </div>

        {/* 2b. Integration with Business Workflows */}
        <div className="flex gap-[48px] items-start max-w-[1280px] w-full">
          <div className="flex flex-1 flex-col items-start min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white w-full">
              {"Integration with Business Workflows "}
            </h2>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <div className="flex flex-col gap-[16px] items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                {`A website should not exist in isolation. To create real value, it must communicate with the other tools a business uses daily. WellsGroup specializes in integrating websites with CRMs, ERP systems, lead management tools, and automated marketing platforms. `}
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                {`When a website is properly integrated, data flows seamlessly between the front-end interface and the back-end operations. For example, a lead captured on a landing page should automatically appear in the sales team’s CRM with all the necessary contexts. This reduces manual data entry, prevents human error, and allows for more accurate reporting and decision-making. `}
              </p>
            </div>
          </div>
        </div>

        {/* 2c. Building for Content and Management */}
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2
              className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              {"Building for Content and Management "}
            </h2>
            <div className="flex flex-col gap-[24px] items-center px-[80px] w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
                {`We understand that a website is a living system. Business owners and operators need to manage content, update information, and track performance without needing a developer for every small change. We build intuitive management interfaces that give your team control over the system while maintaining the integrity of the underlying code. `}
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
                {`Our focus is on creating a balance between flexibility and stability. We provide the tools for your team to execute their daily tasks while ensuring the core architecture remains protected. This empowers the business to be agile without compromising the technical health of the platform. `}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Get My Free Proposal
            </span>
          </button>
        </div>
      </div>

      {/* CARD 3 — Light: Long-Term Operation + Why Technical Excellence Matters for SEO */}
      <div className="bg-[#fbfbfb] flex flex-col gap-[84px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
        {/* 3a. Long-Term Operation and Maintenance */}
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
              Long-Term Operation and Maintenance
            </h2>
            <div className="flex flex-col gap-[16px] items-center px-[80px] w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
                {`The launch of a website is the beginning of its operational life, not the end of our responsibility. WellsGroup remains involved to ensure the system continues to perform as intended. Technology evolves, and the digital environment changes constantly. Regular maintenance is required to keep a website secure and compatible with modern browsers and devices. `}
              </p>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
                Our operational support includes:
              </p>
            </div>
          </div>

          <div className="flex gap-[48px] items-start justify-center w-full">
            {supportCards.map((card) => (
              <div
                key={card.number}
                className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-1 flex-col gap-[12px] items-start min-w-px px-[25px] py-[33px] rounded-[32px] self-stretch"
              >
                <div className="h-[48px] relative shrink-0 w-[53.063px]">
                  <p className="absolute font-sans font-bold leading-[48px] left-0 text-[48px] text-[#a0a7b8] top-0 whitespace-nowrap">
                    {card.number}
                  </p>
                </div>
                <p className="font-sans font-normal leading-[1.6] text-[16px] text-white">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center px-[80px] w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
              {`By taking responsibility for the long-term health of the system, we allow business leaders to focus on their core operations rather than technical troubleshooting. `}
            </p>
          </div>
        </div>

        {/* 3b. Why Technical Excellence Matters for SEO */}
        <div className="flex gap-[48px] items-start max-w-[1280px] w-full">
          <div className="flex flex-1 flex-col items-start min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-[650px] whitespace-pre-wrap">
              {"Why Technical Excellence "}
              <br aria-hidden="true" />
              {"Matters for SEO"}
            </h2>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start min-w-px">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
              {`Search engines like Google prioritize websites that provide a superior technical experience. While content is important, the underlying structure of the site determines how well that content is indexed and ranked. Our websites are built with clean, semantic code that makes it easy for search engine crawlers to understand the site’s hierarchy and relevance. `}
            </p>
            <button
              type="button"
              className="bg-[#0f0f0f] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2"
            >
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
                Book a System Consultation
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* CARD 4 — Dark symmetric: Foundations + Serving + Partnership */}
      <div className="bg-[#0f0f0f] flex flex-col gap-[84px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
        {/* 4a. Technical Foundations That Drive Visibility */}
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
                <source src="/videos/web-design-foundations.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[32px] items-start justify-center min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white w-full">
              Technical Foundations That Drive Visibility
            </h2>
            <div className="flex flex-col gap-[16px] items-start w-full">
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                {`We focus on the technical factors that drive search visibility, such as: `}
              </p>
              <div className="flex gap-[12px] items-start w-full">
                <div className="flex flex-1 flex-col gap-[12px] items-start min-w-px">
                  {visibilityBulletsCol1.map((label) => (
                    <VisibilityBullet key={label} label={label} />
                  ))}
                </div>
                <div className="flex flex-1 flex-col gap-[12px] items-start min-w-px">
                  {visibilityBulletsCol2.map((label) => (
                    <VisibilityBullet key={label} label={label} />
                  ))}
                </div>
              </div>
              <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
                {`When a website is built correctly from an engineering perspective, it naturally performs better in search results. This creates a sustainable foundation for organic growth without relying on short-term marketing tactics. `}
              </p>
            </div>
          </div>
        </div>

        {/* 4b. Serving Complex Business Needs */}
        <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
          <div className="flex flex-1 max-w-[672px] flex-col items-start min-w-px">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white w-full">
              {"Serving Complex Business Needs "}
            </h2>
          </div>
          <div className="flex flex-1 flex-col gap-[16px] items-start min-w-px">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
              {`WellsGroup works with organizations that require more than just a simple online presence. We serve companies in logistics, SaaS, media, and education—industries where the website is a critical tool for daily operations. These businesses require high uptime, reliable data handling, and the ability to process complex user interactions. `}
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] w-full">
              {`Our experience across different sectors allows us to apply proven frameworks to unique operational challenges. We understand that a logistics company has different requirements than an educational marketplace, and we tailor the system architecture to meet those specific demands. `}
            </p>
          </div>
        </div>

        {/* 4c. A Partnership for Digital Growth */}
        <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[32px] w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2
              className="font-display font-extrabold h-[40px] leading-[1.2] text-[36px] text-center text-white w-full"
              style={{
                textShadow:
                  "2px 4px 8px rgba(255,107,53,0.25), 0px 4px 4px rgba(0,0,0,0.25)",
              }}
            >
              A Partnership for Digital Growth
            </h2>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#a0a7b8] w-full">
              {`At WellsGroup, trust is built through consistent execution and technical transparency. We take ownership of outcomes, explain architectural choices, and ensure systems are ready to scale. Founded in 2022, WellsGroup helps businesses navigate the complexities of the modern digital landscape, building systems that are reliable today and prepared for tomorrow.`}
            </p>
          </div>

          <div className="flex gap-[48px] items-start justify-center w-full">
            <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-1 flex-col gap-[12px] items-start min-w-px px-[49px] py-[33px] rounded-[32px] self-stretch">
              <div className="flex flex-col gap-[16px] items-start w-full">
                <img
                  alt=""
                  aria-hidden="true"
                  src={icons.wdFlag}
                  width={24}
                  height={24}
                  className="block size-[24px]"
                />
                <p className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
                  Ownership of Outcomes
                </p>
              </div>
              <p className="flex-1 font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                We focus on practical realities, not hype. Every decision is
                explained clearly, empowering leaders to invest confidently in
                their digital infrastructure.
              </p>
            </div>
            <div className="bg-[#333] border border-transparent drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-1 flex-col gap-[12px] items-start min-w-px px-[49px] py-[33px] rounded-[32px] self-stretch">
              <div className="flex flex-col gap-[16px] items-start w-full">
                <img
                  alt=""
                  aria-hidden="true"
                  src={icons.wdSystemsThinking}
                  width={24}
                  height={24}
                  className="block size-[24px]"
                />
                <p className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-nowrap">
                  Systems Thinking for Growth
                </p>
              </div>
              <p className="flex-1 font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                Your website should be a source of efficiency, not frustration.
                By applying systems thinking and long-term operations,
                WellsGroup ensures your digital foundation remains a powerful
                tool for growth.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="bg-gradient-to-r from-[#c635ff] to-[#0095df] flex flex-col items-center justify-center px-[32px] py-[20px] rounded-[100px] shrink-0 cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c635ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0f]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Get My Free Proposal
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
