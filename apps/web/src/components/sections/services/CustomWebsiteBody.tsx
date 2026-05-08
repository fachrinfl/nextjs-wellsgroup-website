/**
 * Custom Website Design body — every Figma section between the hero
 * and the FAQ for `/services/web-design-and-development/custom-website-design-services`
 * (Figma node 646:7905). Bundled into a single file the way
 * `BrandingBody` and `WebDesignBody` are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px] py-[100px]` containing
 *     two sub-blocks separated by `gap-[100px]`:
 *      A1. Why Your Business Needs a Custom Website  — video left,
 *          text + 4-bullet checklist right, black CTA
 *      A2. Custom Fit Web Design vs. Templates       — 2 comparison
 *          cards (gray Template card, dark Custom card), each with a
 *          6-item bulleted list, black CTA underneath
 *  B. Dark section `bg-[#0f0f0f] py-[100px]` containing:
 *      B1. Why Custom Website Design Is the Best Option — 4 gradient
 *          stat cards (40% / 90% / 48% / 94%), closing paragraph,
 *          gradient CTA
 *      B2. Our Web Design Process — 4 numbered cards (01–04) +
 *          gradient CTA
 *  C. Light card `bg-[#fbfbfb] rounded-[64px]` with the 12-card
 *     "Our Custom Website Design Services" grid (3×4), black CTA
 *  D. Dark rounded card `bg-[#0f0f0f] rounded-[64px]` with the 6
 *     numbered "Why Choose WellsGroup Custom Website Design?" cards
 *     (3×2), gradient CTA
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why Your Business Needs a Custom Website ==============

const whyNeedBullets = [
  "Increase Visibility",
  "Enhance User Experience",
  "Drive Conversions",
  "Strengthen Brand Identity",
] as const;

function WhyYouNeedCustomWebsiteBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      {/* Left: looping video — same dual-corner radius as the branding
          page's hero-side image, kept consistent across sub-services. */}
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
          <source src="/videos/why-custom-website.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Right: heading + lead + key-points checklist + CTA */}
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          <span className="block">Why Your Business Needs</span>
          <span className="block">a Custom Website</span>
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Your website is the backbone of your digital presence. At WellsGroup,
          we engineer websites that are responsive, scalable, and aligned with
          your brand DNA.
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Key Points:
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {whyNeedBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center">
              <GradientCheckIcon />
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Evaluate My Website Needs</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Custom Fit Web Design vs. Templates ==============

const templateBullets = [
  "Limited customization",
  "Generic design",
  "Lower upfront cost",
  "Restricted SEO",
  "Security dependent on template provider's security",
  "Short-term solution",
] as const;

const customBullets = [
  "Fully tailored to your brand",
  "Unique, scalable identity",
  "Higher ROI long-term",
  "SEO-optimized architecture",
  "Higher security standards with customized protection",
  "Long-term investment with growth-focused scalability",
] as const;

function TemplatesVsCustomBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          Custom Fit Web Design vs. Templates
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[120px]">
          Templates may save time, but they limit flexibility and uniqueness.
          WellsGroup custom websites are engineered for scalability, SEO, and
          customer-centric experiences.
        </p>
      </div>

      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {/* Card A: gray (less attractive) */}
        <article className="bg-[#a0a7b8] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Template Websites
          </h3>
          <ul className="list-disc ms-[24px] flex flex-col gap-[8px]">
            {templateBullets.map((item) => (
              <li
                key={item}
                className="font-sans font-semibold leading-[1.6] text-[16px] text-[#f8fafc]"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
        {/* Card B: dark (preferred) */}
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Custom WellsGroup Websites
          </h3>
          <ul className="list-disc ms-[24px] flex flex-col gap-[8px]">
            {customBullets.map((item) => (
              <li
                key={item}
                className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <BlackCtaButton>Build My Custom Website</BlackCtaButton>
    </div>
  );
}

function WhyAndTemplatesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhyYouNeedCustomWebsiteBlock />
      <TemplatesVsCustomBlock />
    </section>
  );
}

// ============== B1. 4-stat row + closing CTA ==============

const bestOptionStats = [
  {
    stat: ["40% of", "Online Users"] as const,
    caption:
      "abandon a website with a three-second delay in page load time (Kissmetrics).",
  },
  {
    stat: ["90% of Online Shoppers"] as const,
    caption:
      "trust a brand that provides positive user experience (UX) (Toptal).",
  },
  {
    stat: ["48% of Consumers"] as const,
    caption:
      "indicate website design as the ultimate deciding factor in determining the credibility of a business (Ironpaper).",
  },
  {
    stat: ["94% of First Impressions"] as const,
    caption:
      "are related to a website's visual appeal and navigation (ResearchGate).",
  },
] as const;

function BestOptionStatsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
        Why Custom Website Design Is the Best Option
      </h2>
      <ul className="flex gap-[48px] items-start w-full">
        {bestOptionStats.map((item) => (
          <li
            key={item.caption}
            className="flex flex-1 flex-col gap-[16px] items-center"
          >
            <span className="bg-clip-text bg-gradient-to-r from-[#d735ff] to-[#008adf] font-display font-extrabold leading-[1.2] text-[36px] text-center text-transparent">
              {item.stat.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              {item.caption}
            </p>
          </li>
        ))}
      </ul>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
        A WellsGroup custom website ensures speed, trust, and credibility. With
        robust architecture and brand-strengthening design, your site becomes a
        growth engine.
      </p>
      <GradientCtaButton>Book a Consultation</GradientCtaButton>
    </div>
  );
}

// ============== B2. 4-step Web Design Process ==============

const designProcess = [
  {
    number: "01",
    title: "Kick Off",
    body: "Define goals, audience, and expectations to set a clear foundation.",
  },
  {
    number: "02",
    title: "Strategy",
    body: "Develop mockups and a comprehensive action plan.",
  },
  {
    number: "03",
    title: "Development",
    body: "Build front-end, back-end, and SEO elements.",
  },
  {
    number: "04",
    title: "Launch",
    body: "Deploy live site with training and ongoing support.",
  },
] as const;

function WebDesignProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center px-[80px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Our Web Design Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
          At WellsGroup, we follow a structured process to ensure every website
          is engineered for scalability, performance, and brand alignment.
        </p>
      </div>
      <ul className="flex gap-[48px] items-stretch justify-center w-full">
        {designProcess.map((step) => (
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
      <GradientCtaButton>Start My Web Design Project</GradientCtaButton>
    </div>
  );
}

function StatsAndProcessSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <BestOptionStatsBlock />
      <WebDesignProcessBlock />
    </section>
  );
}

// ============== C. 12-card services grid ==============

const customServices = [
  {
    title: "WordPress Experts",
    body: "Work with experienced WordPress specialists who go beyond pre-made themes and plugins to craft a site that reflects your distinct branding.",
  },
  {
    title: "Website Analysis",
    body: "We perform usability audits, content accuracy checks, and technical reviews to deliver a results-driven website that attracts and retains customers.",
  },
  {
    title: "Logo Design",
    body: "Build a unique brand identity with personalized logo concepts embedded into your website. Choose the design that best captures your brand image.",
  },
  {
    title: "Video Production",
    body: "Engage visitors with high-quality video content. From scriptwriting to drone videography, we create visuals that communicate your message effectively.",
  },
  {
    title: "Content Writing",
    body: "SEO-optimized content that establishes thought leadership and keeps visitors engaged. Original blog posts and web copy tailored to your audience.",
  },
  {
    title: "eCommerce Web Design",
    body: "Deliver seamless shopping experiences with optimized navigation, compelling product descriptions, and high-resolution visuals.",
  },
  {
    title: "Website Hosting",
    body: "Secure, reliable hosting with high uptime, unlimited bandwidth, and proactive malware protection to keep your site running smoothly.",
  },
  {
    title: "ADA Compliant Web Design",
    body: "Accessible websites for all users, with proper contrast ratios, consistent navigation, and keyboard-friendly features.",
  },
  {
    title: "CMS Integration",
    body: "Flexible content management systems with multilingual capabilities and reusable components for scalable publishing.",
  },
  {
    title: "Responsive Web Design",
    body: "Ensure your website adapts to all screen sizes and devices, boosting retention and conversions.",
  },
  {
    title: "Website Maintenance",
    body: "Ongoing updates, backups, and security checks to keep your site secure and performing at its best.",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    body: "Drive leads and maximize ROI with optimized CTAs, simplified checkout processes, and compelling content.",
  },
] as const;

function CustomServicesGridSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            Our Custom Website Design Services
          </h2>
          <div className="flex flex-col items-center text-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              100% Unique, Scalable Website Design for Your Business.
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {"We don't just design websites—we engineer digital systems that scale, strengthen your brand, and drive measurable growth."}
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {customServices.slice(rowStart, rowStart + 3).map((card) => (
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
        <BlackCtaButton>Explore Full Web Design Solutions</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup 6 numbered cards ==============

const whyChooseCards = [
  {
    number: "01",
    title: "Transparent Partnership",
    body: "Clear timelines, costs, and deliverables with no surprises.",
  },
  {
    number: "02",
    title: "Innovative Approach",
    body: "Ahead of trends and technologies to keep your brand future-ready.",
  },
  {
    number: "03",
    title: "Custom Solutions",
    body: "Tailored strategies that align with your unique objectives.",
  },
  {
    number: "04",
    title: "Expert Specialists",
    body: "Deep expertise in brand engineering and digital operations.",
  },
  {
    number: "05",
    title: "Efficient Management",
    body: "On-budget, on-time delivery without compromising quality.",
  },
  {
    number: "06",
    title: "Cost-Effective Impact",
    body: "High-value branding solutions that maximize ROI within budget constraints.",
  },
] as const;

function WhyChooseSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Custom Website Design?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Choosing WellsGroup means partnering with a team that engineers
            websites as operational systems, not just design projects.
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {whyChooseCards.slice(rowStart, rowStart + 3).map((card) => (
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

export function CustomWebsiteBody() {
  return (
    <>
      <WhyAndTemplatesSection />
      <StatsAndProcessSection />
      <CustomServicesGridSection />
      <WhyChooseSection />
    </>
  );
}
