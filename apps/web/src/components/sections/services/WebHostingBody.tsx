/**
 * Web Hosting Services body — every Figma section between the hero
 * and the FAQ for `/services/web-design-and-development/web-hosting-services`
 * (Figma node 647:25760). Bundled into a single file the way the
 * other service-page bodies are.
 *
 * Sections, top-to-bottom:
 *  A. Light card `bg-[#fbfbfb] rounded-[64px]` containing THREE
 *     sub-blocks separated by `gap-[100px]`:
 *      A1. Why Your Business Needs Website Hosting — video left,
 *          text + 6-bullet checklist right, black CTA
 *      A2. Types of Hosting Solutions — 5 numbered dark cards in
 *          two rows (1fr + 395px / 1fr + 1fr + 395px), black CTA
 *      A3. WellsGroup Hosting Packages — 2 comparison cards
 *          (gray-blue Standard / dark Premium), each with a 6-bullet
 *          list, black CTA
 *  B. Dark full-bleed `bg-[#0f0f0f] py-[100px]` Add-Ons section —
 *     2-col layout (heading left, body + 4 bullets + gradient CTA right)
 *  C. Light card `bg-[#fbfbfb] rounded-[64px]` with the 5-step
 *     "Our Hosting Process" cards (single row, 1fr each), black CTA
 *  D. Dark rounded card `bg-[#0f0f0f] rounded-[64px]` with the 9
 *     numbered "Why Choose WellsGroup Hosting Service?" cards (3×3),
 *     gradient CTA
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Why Your Business Needs Website Hosting ==============

const whyHostingBullets = [
  "99.9% uptime guarantee for seamless user experience.",
  "Reduced Costs",
  "Enhanced Security",
  "Lightning-Fast Load Times",
  "Seamless User Experience",
  "Scalable Bandwidth",
] as const;

function WhyHostingBlock() {
  return (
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
          <source src="/videos/why-web-hosting.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Right: heading + lead + key-points checklist + CTA */}
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          <span className="block">Why Your Business Needs</span>
          <span className="block">Website Hosting</span>
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Your website is only as strong as the server behind it. WellsGroup
          hosting ensures uptime, speed, and security so your digital systems
          perform flawlessly.
        </p>
        <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
          Key Points:
        </p>
        <ul className="flex flex-col gap-[12px] w-full">
          {whyHostingBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-center">
              <GradientCheckIcon />
              <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Optimize My Website Now</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Types of Hosting Solutions ==============

const hostingTypes = [
  {
    number: "01",
    title: "Shared Hosting",
    body:
      "This website hosting solution offers multiple websites the opportunity to share the resources of a single server, including memory, storage and processing power. Since costs are divided among several users, this type of web site hosting is ideal for small-scale websites looking for an affordable option. However, since resources are shared, site performance can be impaired by high-traffic or resource-heavy websites.",
  },
  {
    number: "02",
    title: "VPS Hosting",
    body:
      "If you choose VPS web hosting, your website shares a physical server with other users, but the web host creates a virtual partition for each website. Compared to shared hosting, this setup delivers greater security and control. VPS web hosting is suitable for medium-sized websites, eCommerce stores and blogs with a growing number of visitors.",
  },
  {
    number: "03",
    title: "Cloud Hosting",
    body:
      "Cloud web hosting service relies on a cluster of web servers to host websites and offer high reliability and scalability. With cloud web hosting service, you can count on optimal performance, even during peak traffic periods on your site. Large-scale websites can also benefit from cloud website hosting as it minimizes the risk of downtime and hardware failures.",
  },
  {
    number: "04",
    title: "WordPress Hosting",
    body:
      "This type of web hosting is specifically designed for WordPress-powered websites. It offers distinct capabilities, including pre-installed themes and plugins, one-click WordPress installations, automatic updates and security measures. A WordPress web site hosting service simplifies site maintenance and lowers the risk of potential issues.",
  },
  {
    number: "05",
    title: "Dedicated Hosting",
    body:
      "Dedicated website hosting is suitable for high-traffic websites and large businesses. It allocates an entire physical server for each website, allowing you to configure the server and select your preferred software and operating system.",
  },
] as const;

function HostingTypeCard({
  step,
  fixedWidth = false,
}: {
  step: (typeof hostingTypes)[number];
  fixedWidth?: boolean;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${
        fixedWidth ? "shrink-0 w-[395px]" : "flex-1"
      }`}
    >
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
        {step.number}
      </span>
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {step.title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {step.body}
      </p>
    </article>
  );
}

function HostingTypesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      {/* Header is LEFT-aligned (unlike the Hosting Packages block,
          which is centered). Matches the Figma render where this
          section's H2 sits at the same x as the leftmost card below. */}
      <div className="flex flex-col gap-[24px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Types of Hosting Solutions
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          Choose the right hosting plan for your business needs. WellsGroup
          offers scalable solutions designed for performance, security, and
          growth.
        </p>
      </div>
      {/* Row 1: Shared (1fr) + VPS (395px). Row 2: Cloud (1fr) +
          WordPress (1fr) + Dedicated (395px) — exact Figma layout. */}
      <div className="flex flex-col gap-[48px] w-full">
        <div className="flex gap-[48px] items-stretch w-full">
          <HostingTypeCard step={hostingTypes[0]} />
          <HostingTypeCard step={hostingTypes[1]} fixedWidth />
        </div>
        <div className="flex gap-[48px] items-stretch w-full">
          <HostingTypeCard step={hostingTypes[2]} />
          <HostingTypeCard step={hostingTypes[3]} />
          <HostingTypeCard step={hostingTypes[4]} fixedWidth />
        </div>
      </div>
      <BlackCtaButton>Secure and Streamline My Website</BlackCtaButton>
    </div>
  );
}

// ============== A3. WellsGroup Hosting Packages ==============

const standardPackageBullets = [
  "Quarterly site updating",
  "Security updates",
  "Uptime monitoring",
  "Free malware removal",
  "Standard Secure Sockets Layer (SSL)",
  "Free migration up to the first 3 hours",
] as const;

const premiumPackageBullets = [
  "Quarterly site updating",
  "Security updates",
  "Uptime monitoring",
  "Free malware removal",
  "Standard SSL",
  "Free migration up to the first 3 hours",
] as const;

function HostingPackagesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          WellsGroup Hosting Packages
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[120px]">
          Tailored hosting packages designed to fit your business scale and
          growth trajectory.
        </p>
      </div>

      <div className="flex gap-[48px] items-stretch justify-center w-full">
        {/* Standard card — gray-blue tertiary bg, secondary-white text */}
        <article className="bg-[#a0a7b8] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Standard Hosting
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#f6f4f1]">
            Our standard website hosting services include up to{" "}
            <span className="font-bold">2GB of storage</span> and is geared
            toward brochure and basic websites.
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[8px]">
            {standardPackageBullets.map((item) => (
              <li
                key={item}
                className="font-sans font-semibold leading-[1.6] text-[16px] text-[#f6f4f1]"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
        {/* Premium card — dark bg, tertiary text */}
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Premium Hosting
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Our premium website hosting services include up to{" "}
            <span className="font-bold">10GB of storage</span> and is geared
            toward low to medium eCommerce and larger traffic sites.
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[8px]">
            {premiumPackageBullets.map((item) => (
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

      <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
    </div>
  );
}

function WhyTypesPackagesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhyHostingBlock />
      <HostingTypesBlock />
      <HostingPackagesBlock />
    </section>
  );
}

// ============== B. Business Website Hosting Add-Ons ==============

const addOnsBullets = [
  "Install SSL: Secure HTTPS protocol.",
  "Install CDN: Faster global performance.",
  "Extra Traffic: Scale beyond 25k visits/month.",
  "Advanced Functionality: eCommerce, membership, or custom features.",
] as const;

function AddOnsSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center overflow-hidden py-[100px] w-full">
      <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-start max-w-[672px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
            Business Website Hosting Add-Ons
          </h2>
        </div>
        <div className="flex flex-col flex-1 gap-[32px] items-start min-w-px">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            In addition to our core domain hosting services, we also offers a
            range of add-ons to further enhance your server hosting experience.
            These hosting web site add-ons provide greater functionality, more
            growth opportunities and protection against vulnerabilities.
          </p>
          <ul className="flex flex-col gap-[12px] w-full">
            {addOnsBullets.map((item) => (
              <li key={item} className="flex gap-[16px] items-start">
                <GradientCheckIcon />
                <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <GradientCtaButton>Enhance My Site Performance Now</GradientCtaButton>
        </div>
      </div>
    </section>
  );
}

// ============== C. Our Hosting Process ==============

const hostingProcess = [
  {
    number: "01",
    title: "Consultation",
    body: "Define scope and audit your site.",
  },
  {
    number: "02",
    title: "Custom Package",
    body: "Tailored hosting plan for your needs.",
  },
  {
    number: "03",
    title: "Seamless Migration",
    body: "Preserve design, content, and functionality.",
  },
  {
    number: "04",
    title: "Performance Optimization",
    body: "Speed, security, and responsiveness.",
  },
  {
    number: "05",
    title: "Scalability",
    body: "Flexible upgrades as your traffic grows.",
  },
] as const;

function HostingProcessSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] px-[80px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            Our Hosting Process
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[80px]">
            At WellsGroup, hosting process is designed to save you time, reduce
            risks, and maximize performance.
          </p>
        </div>
        <ul className="flex gap-[48px] items-stretch justify-center w-full">
          {hostingProcess.map((step) => (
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
        <BlackCtaButton>{"Maximize My Website's Potential"}</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup Hosting Service ==============

const whyChooseHosting = [
  {
    number: "01",
    title: "Unmatched Support",
    body: "24/7 monitoring and technical assistance.",
  },
  {
    number: "02",
    title: "WordPress Specialized Hosting",
    body: "Optimized for WordPress ecosystem.",
  },
  {
    number: "03",
    title: "Free Malware Removal",
    body: "Restore and protect your site at no extra cost.",
  },
  {
    number: "04",
    title: "Hosting + Maintenance",
    body: "Combined packages for peace of mind.",
  },
  {
    number: "05",
    title: "Competitive Pricing",
    body: "Flexible plans for startups and enterprises.",
  },
  {
    number: "06",
    title: "Proven Track Record",
    body: "Reliable uptime and fast issue resolution.",
  },
  {
    number: "07",
    title: "Extensive Industry Experience",
    body: "Our experts have brought unparalleled skills and knowledge to every project we undertake.",
  },
  {
    number: "08",
    title: "Dedicated Specialists",
    body: "Expert team with industry experience.",
  },
  {
    number: "09",
    title: "More Than Hosting",
    body: "Integrated digital marketing and SEO solutions.",
  },
] as const;

function WhyChooseHostingSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup Hosting Service?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Partner with WellsGroup and gain hosting solutions that go beyond
            uptime — we deliver reliability, scalability, and peace of mind.
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li key={rowStart} className="flex gap-[48px] items-stretch w-full">
              {whyChooseHosting.slice(rowStart, rowStart + 3).map((card) => (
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

export function WebHostingBody() {
  return (
    <>
      <WhyTypesPackagesSection />
      <AddOnsSection />
      <HostingProcessSection />
      <WhyChooseHostingSection />
    </>
  );
}
