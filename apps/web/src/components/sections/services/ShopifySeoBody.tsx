/* eslint-disable @next/next/no-img-element */
/**
 * Shopify SEO body — Figma node 880:55738.
 *
 * Layout: 4 outer panels packing 7 sub-sections.
 *
 *  A. Light rounded panel A (gap-100):
 *     A1. The Best Shopify SEO Services For eCommerce Success (image
 *         left + 4-paragraph body, NO CTA)
 *     A2. Grow Your eCommerce Business Through Shopify SEO Marketing
 *         (heading-only-left + single-paragraph body-right + black
 *         CTA "Get My Free Proposal")
 *  B. Dark FULL-WIDTH non-rounded band (gap-100) wraps THREE
 *     sub-blocks:
 *     B1. Key Features That Make Shopify Ideal For eCommerce Success
 *         (centered 2-line H2 + 9 gradient-check items in 3-col 3-row
 *         column-major + gradient CTA "Book a Consultation")
 *     B2. Beyond Products – Shopify Enables Diverse Offerings (2-col
 *         layout — H2 left, lead-in + 6-item 2×3 + closing-line right;
 *         NO CTA; H2 contains a U+2013 EN DASH)
 *     B3. Grow Your eCommerce Business Through Shopify SEO Marketing
 *         (centered 2-line H2 with explicit `<br>` + 2-paragraph body
 *         + gradient CTA "Let's Build My Shopify SEO")
 *  C. Light rounded panel B:
 *     C1. WellsGroup eCommerce SEO Services (10 unnumbered cards in
 *         3+3+3+1 row layout — row 4 single fixed-width card
 *         `w-[395px]` + black CTA "Get My Free Proposal").
 *         The H2 reads "WellsGroup eCommerce SEO Services" verbatim
 *         (Figma copy artifact preserved on the Shopify SEO page).
 *  D. Dark rounded — Why Choose WellsGroup For Your Shopify SEO
 *     (6 numbered cards 3×2 + gradient CTA "Partner With WellsGroup").
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. The Best Shopify SEO Services ==============

function BestShopifySeoBlock() {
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
          <source src="/videos/shopify-seo-best.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          The Best Shopify SEO Services For eCommerce Success
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Boost your brand discoverability and drive better sales with WellsGroup’s custom Shopify SEO services."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Shopify is one of the world’s leading eCommerce platforms, powering millions of active stores and redefining the global marketplace. As an all‑in‑one solution, Shopify enables brands to build, manage, and scale their online presence with ease."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "If your business is not yet leveraging Shopify, it’s time to reconsider your digital marketing strategy. WellsGroup’s Shopify SEO services are designed to help you maximize the full potential of this platform — whether you’re launching a new store or migrating from another system."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "We make it easier for your ideal customers to find your business in organic and AI‑powered search results, earn their trust, and ramp up your eCommerce sales through strategic Shopify marketing and store optimization."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== A2. Grow Your eCommerce Business (Sec 4) ==============

function GrowEcommerceBusinessBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
        Grow Your eCommerce Business Through Shopify SEO Marketing
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Shopify is one of today’s most reliable, fully hosted eCommerce platforms. With its seamless interface, customizable templates, and vast library of apps and integrations, Shopify empowers brands to manage every aspect of their online store — from inventory and payments to shipping and customer engagement — all in one place."
          }
        </p>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

function ShopifySeoLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <BestShopifySeoBlock />
      <GrowEcommerceBusinessBlock />
    </section>
  );
}

// ============== B1. Key Features — 9 gradient-check items 3×3 ==============

// Row-major order so a 3-column CSS grid aligns items by row across
// all three columns even when descriptions wrap to different lengths.
const keyFeaturesItems: ReadonlyArray<{ title: string; body: string }> = [
  // Row 1
  {
    title: "Full Cloud‑Based Platform ",
    body: "Secure, scalable, and accessible anytime.",
  },
  {
    title: "24/7 Customer Support ",
    body: "Reliable assistance whenever you need it.",
  },
  {
    title: "Abandoned Cart Recovery ",
    body: "Re‑engage customers and recover lost sales.",
  },
  // Row 2
  {
    title: "100+ Storefront Themes ",
    body: "Customizable designs tailored to your brand.",
  },
  {
    title: "Secure Transactions ",
    body: "Trusted payment processing worldwide.",
  },
  {
    title: "Robust Analytics & Reporting ",
    body: "Data insights to guide smarter decisions.",
  },
  // Row 3
  {
    title: "Feature‑Rich & Customizable ",
    body: "Flexible tools to meet diverse business needs.",
  },
  {
    title: "App Integrations ",
    body: "Extend functionality with built‑in support.",
  },
  {
    title: "Integrated Payment Services ",
    body: "Support for 100+ global payment processors.",
  },
];

function KeyFeaturesBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full px-[80px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full whitespace-pre-wrap">
        {"Key Features That Make Shopify Ideal \nFor eCommerce Success"}
      </h2>
      <ul className="grid grid-cols-3 auto-rows-fr gap-x-[32px] gap-y-[12px] items-start w-full">
        {keyFeaturesItems.map((item) => (
          <li key={item.title} className="flex gap-[16px] items-start">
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
      <GradientCtaButton darkSurface>Book a Consultation</GradientCtaButton>
    </div>
  );
}

// ============== B2. Beyond Products – Shopify Enables Diverse Offerings ==============

const beyondProductsItems: ReadonlyArray<readonly [string, string, string]> = [
  ["Service Appointments", "Digital Products (ebooks, guides, etc.)", "Online Classes & Workshops"],
  ["Consultations", "Memberships", "Digital Gift Cards"],
] as const;

function BeyondProductsBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full px-[80px]">
      <h2 className="flex-1 font-display font-extrabold leading-[1.2] text-[36px] text-white">
        Beyond Products – Shopify Enables Diverse Offerings
      </h2>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Entrepreneurs use Shopify to sell more than just physical goods. WellsGroup helps you optimize Shopify for:"
          }
        </p>
        <div className="flex gap-[16px] items-start w-full">
          {[0, 1].map((colIdx) => (
            <ul
              key={colIdx}
              className="flex flex-col flex-1 gap-[12px] items-start"
            >
              {[0, 1, 2].map((rowIdx) => (
                <li
                  key={rowIdx}
                  className="flex gap-[16px] items-center w-full"
                >
                  <GradientCheckIcon />
                  <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                    {beyondProductsItems[colIdx][rowIdx]}
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "Is your Shopify store optimized for digital success? WellsGroup’s laser‑focused SEO strategies ensure your store is discoverable, competitive, and ready to scale."
          }
        </p>
      </div>
    </div>
  );
}

// ============== B3. Grow Your eCommerce Business (Sec 7, repeat H2) ==============

function GrowEcommerceBusinessSec7Block() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full px-[100px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
        {"Grow Your eCommerce Business Through "}
        <br aria-hidden="true" />
        {"Shopify SEO Marketing"}
      </h2>
      <div className="flex flex-col gap-[16px] items-center w-full">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
          {
            "It takes more than design to succeed. WellsGroup builds robust Shopify SEO strategies to improve visibility, \ncapture qualified traffic, and boost conversions."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-wrap">
          {
            "Partner with WellsGroup for structured store optimization, mobile‑friendly design, \nand secure site performance — all backed by data‑driven SEO strategies."
          }
        </p>
      </div>
      <GradientCtaButton darkSurface>{"Let’s Build My Shopify SEO"}</GradientCtaButton>
    </div>
  );
}

function ShopifySeoDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <KeyFeaturesBlock />
      <BeyondProductsBlock />
      <GrowEcommerceBusinessSec7Block />
    </section>
  );
}

// ============== C. eCommerce SEO Services — 10 cards (3+3+3+1) ==============

const shopifySeoServicesRows: ReadonlyArray<
  ReadonlyArray<{ title: string; body: string }>
> = [
  [
    {
      title: "Shopify Website SEO Audit",
      body: "Evaluate site performance, usability, and security.",
    },
    {
      title: "Keyword Research & Strategy",
      body: "Identify high‑performing keywords and optimize content.",
    },
    {
      title: "Link Building ",
      body: "Acquire quality backlinks and strengthen brand awareness.",
    },
  ],
  [
    {
      title: "On‑Page & Off‑Page Optimization",
      body: "Comprehensive optimization aligned with search standards.",
    },
    {
      title: "Shopify Technical SEO ",
      body: "Improve site speed, fix crawl errors, and enhance visibility.",
    },
    {
      title: "Content Writing ",
      body: "Create compelling product descriptions and blog posts.",
    },
  ],
  [
    {
      title: "Shopify PPC Advertising",
      body: "Drive conversions with targeted paid campaigns.",
    },
    {
      title: "Shopify Web Design ",
      body: "Build optimized, user‑friendly, and branded store designs.",
    },
    {
      title: "Conversion Rate Optimization",
      body: "Refine site elements to maximize ROI.",
    },
  ],
];

const shopifySeoServicesRow4: { title: string; body: string } = {
  title: "Reputation Management ",
  body: "Strengthen trust with review monitoring and response.",
};

function ShopifySeoServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            WellsGroup eCommerce SEO Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
            {
              "WellsGroup ensures your Shopify store is fully optimized to rank higher in search results, \nattract qualified traffic, and convert more visitors into loyal customers:"
            }
          </p>
        </div>
        <div className="flex flex-col gap-[48px] w-full">
          {shopifySeoServicesRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {row.map((card) => (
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
            </div>
          ))}
          <div className="flex items-stretch justify-center w-full">
            <article className="bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch w-[395px]">
              <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
                {shopifySeoServicesRow4.title}
              </h3>
              <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
                {shopifySeoServicesRow4.body}
              </p>
            </article>
          </div>
        </div>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. Why Choose WellsGroup ==============

const whyChooseShopifySeo = [
  {
    number: "01",
    title: "Shopify Marketing Experts",
    body: "Deep platform expertise and eCommerce experience.",
  },
  {
    number: "02",
    title: "Integrated Online Marketing Solutions ",
    body: "SEO combined with PPC, social, and email campaigns.",
  },
  {
    number: "03",
    title: "Dedicated Project Managers ",
    body: "Seamless communication and alignment with your goals.",
  },
  {
    number: "04",
    title: "Results‑Driven Strategy ",
    body: "Data‑driven optimization to capture traffic and sales.",
  },
  {
    number: "05",
    title: "Transparent Campaign Monitoring",
    body: "Real‑time access to performance insights.",
  },
  {
    number: "06",
    title: "Detailed Monthly Reports ",
    body: "Actionable recommendations for continuous improvement.",
  },
] as const;

function WhyChooseShopifySeoSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
            Why Choose WellsGroup For Your Shopify SEO
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
            {
              "Holistic solutions for enhanced brand credibility and measurable growth:"
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseShopifySeo.slice(rowStart, rowStart + 3).map((card) => (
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

export function ShopifySeoBody() {
  return (
    <>
      <ShopifySeoLightBlockA />
      <ShopifySeoDarkBlockB />
      <ShopifySeoServicesSection />
      <WhyChooseShopifySeoSection />
    </>
  );
}
