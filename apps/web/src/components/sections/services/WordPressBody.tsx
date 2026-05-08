/**
 * WordPress Website Design body — every Figma section between the
 * hero and the FAQ for `/services/web-design-and-development/wordpress-website-design-services`
 * (Figma node 646:18175). Mirrors the `BrandingBody` / `CustomWebsiteBody`
 * pattern (single file, sub-section helpers + composed export).
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` with the
 *     "Why WordPress for Your Business" image-left + text-right block.
 *  B. Dark section `bg-[#0f0f0f]` with the 4-numbered "Our WordPress
 *     Web Design Process" cards + gradient CTA.
 *  C. Light card `bg-[#fbfbfb] rounded-[64px]` with the 12-card
 *     "Our WordPress Services" grid (3×4) + black CTA.
 *  D. Dark rounded card `bg-[#0f0f0f] rounded-[64px]` with the 6
 *     numbered "Why Choose WellsGroup WordPress Design?" cards (3×2)
 *     + gradient CTA.
 *
 * Notable per-page divergence: the Why-Choose cards on this page have
 * **white** numerals (Figma node 646:19303), unlike the Branding /
 * Custom Website pages where the numerals render in muted
 * `var(--tertiary-text,#a0a7b8)`. Preserved as-is.
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A. Why WordPress for Your Business ==============

const whyWordpressBullets = [
  "WordPress Web Design Flexibility",
  "Easy-to-Use Content Management System",
  "Powerful WordPress Website Plugins",
  "SEO-Ready WordPress Web Design",
] as const;

function WhyWordpressSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
        {/* Left: looping video — same dual-corner radius as the other
            sub-service "why" sections, kept consistent across pages. */}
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
            <source src="/videos/why-wordpress.mp4" type="video/mp4" />
          </video>
        </div>
        {/* Right: heading + lead + key-points checklist + CTA */}
        <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Why WordPress for Your Business
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"WordPress powers over 40% of websites worldwide. With its flexibility, scalability, and SEO-friendly architecture, it's the ideal platform for businesses that want measurable growth."}
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            Key Points:
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {whyWordpressBullets.map((item) => (
              <li key={item} className="flex gap-[16px] items-center">
                <GradientCheckIcon />
                <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <BlackCtaButton>Discover WordPress Advantages</BlackCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== B. Our WordPress Web Design Process ==============

const wpProcess = [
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
    body: "Build front-end, back-end, and optimize SEO.",
  },
  {
    number: "04",
    title: "Launch",
    body: "Deploy live site with training and ongoing support.",
  },
] as const;

function WordpressProcessSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Our WordPress Web Design Process
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            At WellsGroup, we follow a structured process to ensure every
            WordPress website is engineered for scalability, performance, and
            brand alignment.
          </p>
        </div>
        <ul className="flex gap-[48px] items-stretch justify-center w-full">
          {wpProcess.map((step) => (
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
        <GradientCtaButton>Start My WordPress Project</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. 12-card WordPress Services grid ==============

const wpServices = [
  {
    title: "Professional Design & Development",
    body: "Websites engineered for performance and conversions.",
  },
  {
    title: "Custom WordPress Design",
    body: "Tailored layouts, branded visuals, and integrations.",
  },
  {
    title: "Conversion Rate Optimization",
    body: "A/B testing, heatmaps, and friction-free user journeys.",
  },
  {
    title: "Content Writing",
    body: "SEO-optimized articles and service pages for authority.",
  },
  {
    title: "WordPress SEO",
    body: "Competitor analysis, audits, and algorithm-ready strategies.",
  },
  {
    title: "WordPress Maintenance",
    body: "Proactive monitoring, backups, and performance optimization.",
  },
  {
    title: "WordPress Management",
    body: "Ongoing updates, plugin optimization, and security checks.",
  },
  {
    title: "Technical SEO",
    body: "Core Web Vitals, caching, and mobile optimization.",
  },
  {
    title: "Website Hosting",
    body: "Premium hosting with CDN, caching, and uptime guarantees.",
  },
  {
    title: "ADA Compliance",
    body: "Accessible websites with inclusive design standards.",
  },
  {
    title: "Video Production",
    body: "Script-to-screen video content integrated seamlessly.",
  },
  {
    title: "Website Audit",
    body: "Comprehensive scans for SEO, performance, and security.",
  },
] as const;

function WordpressServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            Our WordPress Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            We provide end-to-end WordPress solutions designed to deliver
            measurable growth.
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {wpServices.slice(rowStart, rowStart + 3).map((card) => (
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
        <BlackCtaButton>Explore Full WordPress Solutions</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup WordPress Design ==============

const wpWhyChoose = [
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
    body: "Deep expertise in WordPress design and operations.",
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

function WhyChooseWordpressSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup WordPress Design?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Partnering with WellsGroup means working with a team that engineers
            WordPress websites as scalable systems, not just design projects.
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {wpWhyChoose.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.number}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]"
                >
                  {/* Numerals are WHITE on this page (Figma node
                      646:19303), distinct from the muted-tertiary
                      numerals used on Branding / Custom Website. */}
                  <span className="font-sans font-bold leading-[48px] text-[48px] text-white">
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

export function WordPressBody() {
  return (
    <>
      <WhyWordpressSection />
      <WordpressProcessSection />
      <WordpressServicesSection />
      <WhyChooseWordpressSection />
    </>
  );
}
