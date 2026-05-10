/* eslint-disable @next/next/no-img-element */
/**
 * eCommerce Optimization body — Figma node 880:52031.
 *
 * Layout: 4 outer panels packing 5 sub-sections.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. Stay One Step Ahead With Professional eCommerce
 *         Optimization Services (image left + 4-paragraph body, NO CTA)
 *     A2. Attract New Customers Through eCommerce SEO (heading-left
 *         with H2 + sub-paragraph stacked / right 2-paragraph body +
 *         black CTA "Optimize My eCommerce Store")
 *  B. Dark FULL-WIDTH non-rounded band (single sub-block):
 *     B1. Why Your Business Needs eCommerce Optimization (centered +
 *         1¶ intro + 6 plain title+desc cards 2×3 + gradient CTA
 *         "Outpace My Competition")
 *  C. Light rounded panel B:
 *     C1. WellsGroup eCommerce Optimization Services (9 unnumbered
 *         cards 3×3 + black CTA "Get My Free Proposal").
 *         H2 itself has a trailing space (Figma authoring quirk).
 *  D. Dark rounded — Why Choose WellsGroup For Your eCommerce Website
 *     Optimization (6 numbered cards 3×2, **orange-tinted gradient
 *     bg** rather than the standard `bg-[#333]`, + gradient CTA
 *     "Partner With WellsGroup"). H2 omits `?`.
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Stay One Step Ahead ==============

function StayOneStepAheadBlock() {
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
          <source src="/videos/ecommerce-opt-stay-ahead.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Stay One Step Ahead With Professional eCommerce Optimization Services
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Are your sales stagnant month‑over‑month? WellsGroup helps you convert abandoned carts and wasted traffic into paying customers with growth‑driven eCommerce optimization services."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "eCommerce optimization is the process of enhancing every element of your online store — from site speed, product pages, navigation, to checkout flows — ensuring peak efficiency and higher conversion rates."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "For businesses, mastering optimization means delivering a seamless and satisfying shopping experience while driving measurable growth. Whether you run a boutique or a Fortune 500 company, optimization should always be a priority."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With WellsGroup, your brand is supported by a team of experts who have successfully executed thousands of optimization projects, helping clients achieve stronger conversions and improved bottom lines."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. Attract New Customers ==============

function AttractNewCustomersBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] w-full">
          Attract New Customers Through eCommerce SEO
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
          {
            "eCommerce optimization is the process of enhancing every element of your online store to ensure it operates at peak efficiency and delivers a seamless shopping experience. This includes improving site speed, product pages, navigation, and checkout flows — all designed to convert more visitors into paying customers."
          }
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "For businesses, mastering optimization means creating a friction‑free journey that boosts conversion rates and builds long‑term customer loyalty. Whether you manage a boutique or a Fortune 500 company, continuous optimization is essential to stay competitive in today’s digital marketplace."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With WellsGroup, you gain access to a team of experts who specialize in conversion‑focused strategies and have helped countless brands achieve measurable growth and stronger bottom lines."
            }
          </p>
        </div>
        <BlackCtaButton>Optimize My eCommerce Store</BlackCtaButton>
      </div>
    </div>
  );
}

function EcommerceOptLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <StayOneStepAheadBlock />
      <AttractNewCustomersBlock />
    </section>
  );
}

// ============== B. Why Your Business Needs eCommerce Optimization ==============

const whyBusinessOptCards: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Improve Search Visibility And Rankings",
    body: "Boost organic traffic with optimized site structure and content.",
  },
  {
    title: "Enhance User Experience ",
    body: "Remove friction points and streamline the shopping journey.",
  },
  {
    title: "Boost Conversion Rates ",
    body: "Refine checkout flows and maximize conversions.",
  },
  {
    title: "Explore Untapped Markets",
    body: "Capture broader audiences and expand market share.",
  },
  {
    title: "Drive Sustained Growth ",
    body: "Position your brand for long‑term scalability.",
  },
  {
    title: "Gain Competitive Advantage ",
    body: "Stay ahead with superior shopping experiences.",
  },
];

function WhyBusinessNeedsOptSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
            Why Your Business Needs eCommerce Optimization
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[100px]">
            {
              "Reach your sales objectives and unlock new revenue opportunities with WellsGroup’s optimization strategies:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyBusinessOptCards.slice(rowStart, rowStart + 3).map((card) => (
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
        <GradientCtaButton darkSurface>Outpace My Competition</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== C. Optimization Services — 9 cards 3×3 ==============

const optimizationServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "eCommerce Content Optimization ",
    body: "Refine product descriptions and content for persuasive, conversion‑driven messaging.",
  },
  {
    title: "eCommerce Web Design ",
    body: "Build visually stunning, functional, and conversion‑focused websites.",
  },
  {
    title: "eCommerce Conversion Optimization ",
    body: "Analyze user behavior and optimize funnels for stronger sales growth.",
  },
  {
    title: "eCommerce SEO",
    body: "Implement SEO best practices to boost visibility and organic traffic.",
  },
  {
    title: "User Experience Testing ",
    body: "Evaluate design and functionality for smoother customer journeys.",
  },
  {
    title: "eCommerce Marketing",
    body: "Amplify brand presence with content, social, and email campaigns.",
  },
  {
    title: "eCommerce PPC Marketing ",
    body: "Drive targeted traffic and maximize ROI with paid ads.",
  },
  {
    title: "Product Photography ",
    body: "Showcase products with high‑quality visuals that attract buyers.",
  },
  {
    title: "Product Video Production ",
    body: "Elevate product storytelling with professional video content.",
  },
];

function EcommerceOptServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            {"WellsGroup eCommerce Optimization Services "}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            {
              "WellsGroup ensures every element of your online store is optimized to deliver seamless experiences, higher conversions, and measurable ROI:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {optimizationServices.slice(rowStart, rowStart + 3).map((card) => (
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

const whyChooseOpt = [
  {
    number: "01",
    title: "Experienced Team ",
    body: "Proven track record in delivering eCommerce growth.",
  },
  {
    number: "02",
    title: "Tailored Solutions",
    body: "Customized strategies aligned with your goals and customer needs.",
  },
  {
    number: "03",
    title: "Data‑Driven Approach",
    body: "Advanced analytics for smarter, performance‑focused decisions.",
  },
  {
    number: "04",
    title: "No Hidden Fees",
    body: "Transparent pricing and clear communication at every stage.",
  },
  {
    number: "05",
    title: "Ongoing Support ",
    body: "Continuous monitoring and optimization post‑launch.",
  },
  {
    number: "06",
    title: "Proven Results ",
    body: "Tangible improvements in conversions, user satisfaction, and ROI.",
  },
] as const;

function WhyChooseEcommerceOptSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Your eCommerce Website Optimization"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "Your one‑stop partner for design, development, strategy, and marketing:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseOpt.slice(rowStart, rowStart + 3).map((card) => (
                <article
                  key={card.number}
                  className="flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(253,126,20,0.2) 0%, rgba(102,102,102,0.2) 100%), linear-gradient(90deg, rgb(29,15,8) 0%, rgb(29,15,8) 100%)",
                  }}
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

export function EcommerceOptimizationBody() {
  return (
    <>
      <EcommerceOptLightBlockA />
      <WhyBusinessNeedsOptSection />
      <EcommerceOptServicesSection />
      <WhyChooseEcommerceOptSection />
    </>
  );
}
