/* eslint-disable @next/next/no-img-element */
/**
 * eCommerce Website Design body — Figma node 898:35592.
 *
 * Layout: 4 outer panels packing 5 sub-sections.
 *
 *  A. Light rounded panel A (gap-100) wraps TWO sub-blocks:
 *     A1. Delivering Outstanding Results For Your Online Store
 *         (image left + 4-paragraph body + black CTA
 *         "Build My Online Store Now")
 *     A2. Why You Need A WellsGroup eCommerce Website (centered + 1¶
 *         intro + 6 dark cards 3×2 + black CTA "Book a Consultation")
 *  B. Dark FULL-WIDTH non-rounded band (single sub-block):
 *     B1. How Professional WellsGroup eCommerce Website Design
 *         Services Help You (centered 2-line H2 — both lines have
 *         trailing spaces — + 1¶ intro + 6 gradient-check items 2×3
 *         where items 3-6 are duplicated `Technical Optimization`
 *         entries (Figma copy bug preserved verbatim) + 2-paragraph
 *         closing + gradient CTA "Build My Online Store Now")
 *  C. Light rounded panel B:
 *     C1. WellsGroup eCommerce Web Development Services (9
 *         unnumbered cards 3×3 + black CTA "Get My Free Proposal")
 *  D. Dark rounded — Why Choose WellsGroup For Your eCommerce Web
 *     Design (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup")
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Delivering Outstanding Results ==============

function DeliveringOutstandingResultsBlock() {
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
          <source src="/videos/ecommerce-design-results.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Delivering Outstanding Results For Your Online Store
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Gone are the days when most shoppers relied on physical stores. Today, eCommerce websites are the first touchpoint customers have with a brand — and WellsGroup ensures that first impression converts into lasting relationships."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Recent studies show that over 33% of the world’s population shops online, and this number continues to grow with mobile commerce. Your business can capture this opportunity with a robust, conversion‑focused eCommerce website design."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "A well‑designed eCommerce site serves as your digital storefront, offering customers the accessibility and convenience they expect. More importantly, a user‑friendly design fosters positive interactions and drives conversions."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Elevate your customers’ shopping experience with a stunning, intuitive, and custom eCommerce web design that guides shoppers toward checkout. With WellsGroup, you gain seamless navigation, powerful search, and optimized filtering — making it effortless for customers to browse your products and complete their purchases."
            }
          </p>
        </div>
        <BlackCtaButton>Build My Online Store Now</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Why You Need A WellsGroup eCommerce Website ==============

const whyYouNeedCards: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Enable Round‑The‑Clock Availability ",
    body: "Sell 24/7 without limitations.",
  },
  {
    title: "Expand Brand Reach",
    body: "Remove barriers and attract new customer segments.",
  },
  {
    title: "Build Trust With Customers ",
    body: "Secure payments, transparent policies, and reliable support.",
  },
  {
    title: "Gather Data‑Driven Insights ",
    body: "Track customer behavior to optimize journeys.",
  },
  {
    title: "Improve Buying Experience ",
    body: "Streamlined shopping aligned with consumer expectations.",
  },
  {
    title: "Reinforce Branding ",
    body: "Cohesive copy, visuals, and design that strengthen recognition.",
  },
];

function WhyYouNeedEcommerceWebsiteBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
          Why You Need A WellsGroup eCommerce Website
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[100px]">
          Expand Your Market Reach Beyond Local Shoppers
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {whyYouNeedCards.slice(rowStart, rowStart + 3).map((card) => (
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
      <BlackCtaButton>Book a Consultation</BlackCtaButton>
    </div>
  );
}

function EcommerceDesignLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <DeliveringOutstandingResultsBlock />
      <WhyYouNeedEcommerceWebsiteBlock />
    </section>
  );
}

// ============== B. How Professional Services Help You ==============

const howProfessionalItems: ReadonlyArray<{ title: string; body: string }> = [
  // Items 3-6 preserve the duplicated "Technical Optimization" copy bug
  // from Figma — flagged in the file header and to be cleaned up by
  // editorial.
  {
    title: "Custom Design & Branding ",
    body: "Bespoke designs that reflect your vision and values.",
  },
  {
    title: "Technical Optimization ",
    body: "Faster load times, secure gateways, and SEO‑ready architecture.",
  },
  {
    title: "Website Security ",
    body: "SSL, encryption, and compliance for safe transactions.",
  },
  {
    title: "Technical Optimization ",
    body: "Faster load times, secure gateways, and SEO‑ready architecture.",
  },
  {
    title: "Technical Optimization ",
    body: "Faster load times, secure gateways, and SEO‑ready architecture.",
  },
  {
    title: "Technical Optimization ",
    body: "Faster load times, secure gateways, and SEO‑ready architecture.",
  },
];

function HowProfessionalServicesSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center gap-[100px] py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full whitespace-pre-wrap">
            {"How Professional WellsGroup \neCommerce Website Design Services Help You "}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-full">
            Streamline Checkout And Drive Growth
          </p>
        </div>
        <ul className="grid grid-cols-2 auto-rows-fr gap-x-[12px] gap-y-[12px] items-start w-full">
          {howProfessionalItems.map((item, idx) => (
            <li key={idx} className="flex gap-[16px] items-start">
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
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
          {
            "Prioritizing e-commerce web design is vital for business growth, but a poorly designed website can hamper your digital success. \nPartnering with a professional eCommerce web design company brings a combination of creative design, technical skills and strategic thinking that helps your business not just exist online but excel."
          }
        </p>
        <GradientCtaButton darkSurface>Build My Online Store Now</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. eCommerce Web Development Services — 9 cards 3×3 ==============

const ecommerceDesignServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Custom eCommerce Website Development ",
    body: "Fully functional, polished platforms tailored to your brand.",
  },
  {
    title: "Website Redesign & Migration ",
    body: "Smooth transitions with zero downtime and optimized performance.",
  },
  {
    title: "Product Photography ",
    body: "High‑quality visuals that highlight product detail and quality.",
  },
  {
    title: "Video Production ",
    body: "Engaging videos that showcase features and inspire action.",
  },
  {
    title: "Platform Integration ",
    body: "CRM, inventory, and API integrations for streamlined operations.",
  },
  {
    title: "Content Writing",
    body: "SEO‑driven copy that ranks high and converts.",
  },
  {
    title: "Conversion Rate Optimization",
    body: "Data‑driven refinements to maximize ROI.",
  },
  {
    title: "Shopify Web Design ",
    body: "Seamless, user‑friendly shopping experiences powered by Shopify.",
  },
  {
    title: "Ongoing Support & Maintenance",
    body: "Continuous monitoring and rapid issue resolution.",
  },
];

function EcommerceDesignServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup eCommerce Web Development Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "From Cart To Conversion, We Design For Growth.\nAt WellsGroup, we build eCommerce websites that transform browsing into buying. \nEvery service is designed to deliver seamless shopping experiences and measurable growth:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {ecommerceDesignServices
                .slice(rowStart, rowStart + 3)
                .map((card) => (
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

const whyChooseEcommerceDesign = [
  {
    number: "01",
    title: "No Templates",
    body: "Every design is crafted intentionally for your brand.",
  },
  {
    number: "02",
    title: "Experienced eCommerce Web Designers",
    body: "UX‑focused designs balancing aesthetics and conversions.",
  },
  {
    number: "03",
    title: "End‑To‑End Solutions ",
    body: "Hosting, design, development, and maintenance in one place.",
  },
  {
    number: "04",
    title: "Continuous Support ",
    body: "Ongoing optimization and rapid issue resolution.",
  },
  {
    number: "05",
    title: "On‑Time Delivery ",
    body: "Launch on schedule, every time.",
  },
  {
    number: "06",
    title: "Detailed Analytics Report ",
    body: "Actionable insights to guide smarter decisions.",
  },
] as const;

function WhyChooseEcommerceDesignSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Your eCommerce Web Design"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Visualize. Customize. Monetize.\nPartner with WellsGroup to unlock your digital potential and make your website your most effective selling tool. \nWe combine UX strategy, creative design, and technical expertise to ensure long‑term growth:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseEcommerceDesign.slice(rowStart, rowStart + 3).map((card) => (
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

export function EcommerceWebDesignBody() {
  return (
    <>
      <EcommerceDesignLightBlockA />
      <HowProfessionalServicesSection />
      <EcommerceDesignServicesSection />
      <WhyChooseEcommerceDesignSection />
    </>
  );
}
