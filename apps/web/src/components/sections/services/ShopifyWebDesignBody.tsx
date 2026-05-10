/* eslint-disable @next/next/no-img-element */
/**
 * Shopify Web Design body — Figma node 898:37563.
 *
 * Layout: 4 outer panels packing 6 sub-sections.
 *
 *  A. Light rounded panel A (gap-100) wraps THREE sub-blocks:
 *     A1. Set Up Your Shopify Store And Start Selling Online
 *         (image left + 2-paragraph body, NO CTA)
 *     A2. What Is Shopify? (heading-only-left + 3-paragraph body +
 *         black CTA "Discuss Your Shopify Project")
 *     A3. Why Your Business Needs Shopify Web Design Services
 *         (centered + 1¶ intro + 6 dark cards 3×2 + black CTA
 *         "Book a Consultation") — cards use dark `bg-[#333]` over
 *         the light panel bg.
 *  B. Dark FULL-WIDTH non-rounded band (single sub-block):
 *     B1. Our Shopify Website Design Process \nHassle‑Free
 *         Collaboration With Experts (centered 2-line H2 + 1¶ intro
 *         + 5 numbered cards in 2 rows: row 1 = 2 cards (R1,C2 fixed
 *         `w-[405.333px]`); row 2 = 3 cards `flex-1` + gradient CTA
 *         "Launch My Shopify Store")
 *  C. Light rounded panel B:
 *     C1. WellsGroup Shopify Web Design Services (9 unnumbered cards
 *         3×3 + black CTA "Get My Free Proposal"). Card 4 (Search
 *         Engine \nOptimization (SEO)) uses an explicit `<br>` for a
 *         2-line title. The intro line 1 preserves a Figma copy bug
 *         where `Attract More Visitors And Keep Them Engaged` is
 *         repeated twice with no separator.
 *  D. Dark rounded — Why Choose WellsGroup For Your Shopify Website
 *     Design (6 numbered cards 3×2 + gradient CTA
 *     "Partner With WellsGroup"). Card 4 keeps the singular
 *     `Dedicated Project Manager` (sister page uses plural).
 */

import {
  BlackCtaButton,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Set Up Your Shopify Store ==============

function SetUpShopifyStoreBlock() {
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
          <source src="/videos/shopify-design-set-up.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Set Up Your Shopify Store And Start Selling Online
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Enhance your Shopify store’s aesthetics and functionality with WellsGroup, guiding visitors seamlessly through the shopping process and converting more prospects into loyal customers."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our expert Shopify web designers deliver visually compelling, easily navigable online stores that keep shoppers engaged and coming back."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. What Is Shopify? ==============

function WhatIsShopifyBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
        What Is Shopify?
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Shopify is an all‑in‑one eCommerce platform that allows businesses of all sizes to build an online store and sell products or services. Known for its user‑friendly interface, robust features, and scalability, Shopify lets you manage products, inventory, orders, shipping, payments, and customers from one place."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Whether you’re starting a new online business or revamping an existing store, Shopify provides the perfect foundation."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "WellsGroup offers fully managed eCommerce website solutions — from ideation and Shopify design & development to ongoing optimization."
            }
          </p>
        </div>
        <BlackCtaButton>Discuss Your Shopify Project</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A3. Why Your Business Needs Shopify Web Design ==============

const whyBusinessShopifyDesignCards: ReadonlyArray<{ title: string; body: string }> =
  [
    {
      title: "Custom Design And Functionality",
      body: "Stand out with unique aesthetics and advanced features.",
    },
    {
      title: "Optimize User Experience ",
      body: "Deliver seamless browsing and checkout to encourage repeat business.",
    },
    {
      title: "Ensure Data Security ",
      body: "Protect customers with secure gateways and SSL encryption.",
    },
    {
      title: "Drive More Traffic And Sales ",
      body: "Partner SEO with design to boost visibility and conversions.",
    },
    {
      title: "Build Brand Consistency ",
      body: "Reinforce logos, fonts, and messaging across every page.",
    },
    {
      title: "Scalability ",
      body: "Seamlessly integrate new features and expand catalogs as you grow.",
    },
  ];

function WhyBusinessShopifyDesignBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
          Why Your Business Needs Shopify Web Design Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center px-[100px]">
          Make a lasting impression with prospects and customers:
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {whyBusinessShopifyDesignCards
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
      <BlackCtaButton>Book a Consultation</BlackCtaButton>
    </div>
  );
}

function ShopifyDesignLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <SetUpShopifyStoreBlock />
      <WhatIsShopifyBlock />
      <WhyBusinessShopifyDesignBlock />
    </section>
  );
}

// ============== B. Process — 5 numbered cards (2 + 3) ==============

function ShopifyDesignProcessSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center py-[100px] overflow-clip w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full whitespace-pre-wrap">
            {"Our Shopify Website Design Process \nHassle‑Free Collaboration With Experts"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center w-full">
            {
              "WellsGroup follows a streamlined process to deliver fully functional, visually appealing Shopify stores:"
            }
          </p>
        </div>
        <div className="flex flex-col gap-[32px] w-full">
          <div className="flex gap-[32px] items-stretch justify-center w-full">
            <ProcessCard
              number="01"
              title="Discovery "
              body="Align goals and processes through initial consultation."
              flexClass="flex-[1_0_0]"
            />
            <ProcessCard
              number="02"
              title="Planning "
              body="Outline structure, design, and features for approval."
              flexClass="w-[405.333px]"
            />
          </div>
          <div className="flex gap-[32px] items-stretch justify-center w-full">
            <ProcessCard
              number="03"
              title="Development "
              body="Build seamless experiences across devices."
              flexClass="flex-[1_0_0]"
            />
            <ProcessCard
              number="04"
              title="Testing "
              body="Ensure flawless functionality before launch."
              flexClass="flex-[1_0_0]"
            />
            <ProcessCard
              number="05"
              title="Launch "
              body="Migrate products/content and go live with confidence."
              flexClass="flex-[1_0_0]"
            />
          </div>
        </div>
        <GradientCtaButton darkSurface>Launch My Shopify Store</GradientCtaButton>
      </div>
    </section>
  );
}

function ProcessCard({
  number,
  title,
  body,
  flexClass,
}: {
  number: string;
  title: string;
  body: string;
  flexClass: string;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${flexClass}`}
    >
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
        {number}
      </span>
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {body}
      </p>
    </article>
  );
}

// ============== C. Web Design Services — 9 cards 3×3 ==============

const shopifyDesignServices: ReadonlyArray<{
  title: React.ReactNode;
  body: string;
}> = [
  {
    title: "Custom Shopify Store Design",
    body: "Tailored layouts and branding to reflect your identity.",
  },
  {
    title: "Responsive Web Design",
    body: "Mobile‑first approach to maximize engagement and conversions.",
  },
  {
    title: "App Integration ",
    body: "Seamless integration of essential apps and third‑party tools.",
  },
  {
    title: (
      <>
        {"Search Engine "}
        <br aria-hidden="true" />
        {"Optimization (SEO)"}
      </>
    ),
    body: "Advanced strategies for higher rankings and visibility.",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    body: "A/B testing and behavior analysis to maximize ROI.",
  },
  {
    title: "Product Photography ",
    body: "High‑quality visuals to showcase products.",
  },
  {
    title: "Content Writing ",
    body: "Engaging copy for product pages, blogs, and landing pages.",
  },
  {
    title: "Video Production ",
    body: "Compelling video content to keep customers engaged.",
  },
  {
    title: "Ongoing Support And Maintenance ",
    body: "Continuous monitoring to ensure smooth performance.",
  },
];

function ShopifyDesignServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full px-[100px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup Shopify Web Design Services
          </h2>
          <div className="flex flex-col gap-[16px] items-center w-full">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              Attract More Visitors And Keep Them EngagedAttract More Visitors
              And Keep Them Engaged
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
              {
                "WellsGroup ensures your Shopify store is designed to captivate visitors, reduce bounce rates, and drive measurable conversions:"
              }
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {shopifyDesignServices.slice(rowStart, rowStart + 3).map((card, idx) => (
                <article
                  key={`${rowStart}-${idx}`}
                  className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch"
                >
                  <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white whitespace-pre-wrap">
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

const whyChooseShopifyDesign = [
  {
    number: "01",
    title: "Certified Shopify Partner ",
    body: "Formal expertise and industry best practices.",
  },
  {
    number: "02",
    title: "No‑Pressure Proposal",
    body: "Transparent quotes tailored to your needs.",
  },
  {
    number: "03",
    title: "Future‑Ready Solutions ",
    body: "Scalable architectures that grow with your business.",
  },
  {
    number: "04",
    title: "Dedicated Project Manager ",
    body: "Clear communication and accountability.",
  },
  {
    number: "05",
    title: "Full In‑House Marketing Team",
    body: "SEO, content, and design aligned for success.",
  },
  {
    number: "06",
    title: "Transparent Collaboration ",
    body: "Open communication and client involvement at every stage.",
  },
] as const;

function WhyChooseShopifyDesignSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap w-full">
            {"Why Choose WellsGroup \nFor Your Shopify Website Design"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "Partner with WellsGroup for conversion‑focused Shopify websites that elevate brand experiences and support long‑term growth:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseShopifyDesign.slice(rowStart, rowStart + 3).map((card) => (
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

export function ShopifyWebDesignBody() {
  return (
    <>
      <ShopifyDesignLightBlockA />
      <ShopifyDesignProcessSection />
      <ShopifyDesignServicesSection />
      <WhyChooseShopifyDesignSection />
    </>
  );
}
