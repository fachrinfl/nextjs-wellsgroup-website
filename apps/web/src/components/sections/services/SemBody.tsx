/* eslint-disable @next/next/no-img-element */
/**
 * Search Engine Marketing body — Figma node 769:39986.
 *
 * Sections, top-to-bottom:
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. What Is SEM And Why It's A Great Investment
 *         (looping video left + intro paragraphs + 4 check bullets +
 *         black CTA right)
 *     A2. A SEM Agency That Gets You To The Top, Fast
 *         (heading-left / 2-paragraph body-right, no image, no CTA)
 *  B. Dark full-bleed panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. What Are Search Engines? (heading-left / single paragraph
 *         right)
 *     B2. What Are The Most Popular Search Engines Today?
 *         (centered heading + 6 numbered logo+stat cards 3×2 +
 *         repeated heading + 3-paragraph expanded body)
 *     B3. What Is Search Engine Marketing? (heading-left / 2-paragraph
 *         body + gradient CTA right)
 *  C. Light rounded panel — Is PPC SEM Essential to My Business?
 *     C1. 2-col intro (heading + sub-line left, 3-paragraph body right)
 *     C2. Centered "Key Advantages of PPC SEM" heading
 *     C3. 6 numbered horizontal advantage rows with outlined-circle
 *         Iconify icons
 *     C4. Black CTA `Start My SEM PPC Campaign`
 *  D. Dark rounded — WellsGroup SEM PPC Advertising
 *     D1. 2-col intro (heading + 18px sub-line left, 2-paragraph body
 *         right)
 *     D2. Centered "Types of SEM PPC Advertising" heading
 *     D3. 4 numbered cards 2×2 (Display / Google Shopping /
 *         Remarketing / YouTube Advertising)
 *     D4. Gradient CTA `Get Quick Leads Now`
 *  E. Light rounded — WellsGroup SEM Services (12 unnumbered cards
 *     4×3, black CTA)
 *  F. Dark rounded — Why Choose WellsGroup For SEM Services? (6
 *     numbered cards 3×2, gradient CTA)
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";
import { icons } from "@/lib/icons";

// ============== A1. What Is SEM And Why It's A Great Investment ==============

const semInvestmentBullets = [
  "Expand Online Reach",
  "Increase Brand Awareness",
  "Connect With Key Stakeholders",
  "Accelerate The Buying Process",
] as const;

function WhatIsSemBlock() {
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
          <source src="/videos/sem-investment.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          What Is SEM And Why It’s A Great Investment
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Search engines are indispensable across industries — from digital marketing, healthcare, education, to eCommerce. They serve as powerful platforms to expand online reach, increase brand awareness, and connect with key stakeholders."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            With WellsGroup SEM campaigns, your business can:
          </p>
        </div>
        <ul className="flex flex-col gap-[12px] w-full">
          {semInvestmentBullets.map((item) => (
            <li key={item} className="flex gap-[16px] items-start w-full">
              <div className="block shrink-0 pt-[3px]">
                <GradientCheckIcon />
              </div>
              <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
                {item}
              </p>
            </li>
          ))}
        </ul>
        <BlackCtaButton>Drive Targeted Website Traffic</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. A SEM Agency That Gets You To The Top, Fast ==============

function SemAgencyBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px]">
        A SEM Agency That Gets You To The Top, Fast
      </h2>
      <div className="flex flex-col flex-1 gap-[16px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Many businesses waste marketing budgets without seeing real results. WellsGroup delivers performance‑driven SEM solutions that put your brand in front of millions of prospects across the web."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Since its inception, WellsGroup has helped brands of all sizes consistently rank high and remain visible in AI‑driven search experiences through strategic, conversion‑focused campaigns."
          }
        </p>
      </div>
    </div>
  );
}

function SemLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <WhatIsSemBlock />
      <SemAgencyBlock />
    </section>
  );
}

// ============== B1. What Are Search Engines? ==============

function WhatAreSearchEnginesBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full px-[80px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white flex-1 max-w-[672px]">
        What Are Search Engines?
      </h2>
      <p className="flex-1 font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
        {
          "Search engines are digital gateways that connect billions of users with information, products, and services every day. They index and rank websites based on relevance, authority, and user intent. For businesses, search engines are not just tools — they are powerful platforms to build visibility, credibility, and customer trust."
        }
      </p>
    </div>
  );
}

// ============== B2. Most Popular Search Engines Today? ==============

type SearchEngineCard = {
  number: string;
  logoSrc?: string;
  logoAlt: string;
  textLogo?: string;
  stat: string;
};

const searchEngineCards: readonly SearchEngineCard[] = [
  {
    number: "01",
    logoSrc: "/images/sem/google.png",
    logoAlt: "Google",
    stat: "90.4%",
  },
  {
    number: "02",
    logoSrc: "/images/sem/bing.png",
    logoAlt: "Bing",
    stat: "4.08%",
  },
  {
    number: "03",
    textLogo: "Yandex",
    logoAlt: "Yandex",
    stat: "1.65%",
  },
  {
    number: "04",
    logoSrc: "/images/sem/yahoo.png",
    logoAlt: "Yahoo",
    stat: "1.46%",
  },
  {
    number: "05",
    logoSrc: "/images/sem/duckduckgo.png",
    logoAlt: "DuckDuckGo",
    stat: "0.87%",
  },
  {
    number: "06",
    logoSrc: "/images/sem/baidu.png",
    logoAlt: "Baidu",
    stat: "0.75%",
  },
];

function PopularSearchEnginesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          What Are The Most Popular Search Engines Today?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center whitespace-pre-line">
          {
            "Numerous search engines are set as a default with web browsers.\nThese include Google, Bing, Yahoo, Baidu, DuckDuckGo, Yandex, Swisscows, CC Search, StartPage and Search Encrypt."
          }
        </p>
      </div>
      <ul className="flex gap-[32px] items-start justify-between w-full">
        {searchEngineCards.map((card) => (
          <li
            key={card.number}
            className="flex flex-col gap-[12px] items-start"
          >
            <span className="font-sans font-bold leading-[48px] text-[48px] text-[#a0a7b8]">
              {card.number}
            </span>
            <div className="flex items-center h-[42px]">
              {card.logoSrc ? (
                <img
                  alt={card.logoAlt}
                  src={card.logoSrc}
                  className="block h-[42px] w-auto object-contain"
                />
              ) : (
                <span className="font-display font-extrabold leading-[42px] text-[32px] text-[#ee2722]">
                  {card.textLogo}
                </span>
              )}
            </div>
            <p className="font-display font-extrabold leading-[32px] text-[24px] text-white">
              {card.stat}
            </p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-[32px] items-center w-full">
        <h3 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          What Are The Most Popular Search Engines Today?
        </h3>
        <div className="flex flex-col gap-[16px] items-center w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Data by the Pew Research Center shows that 1 in 4 online users, or about 33 million U.S. adults, use search engines to perform internet research every day for various reasons, including research, shopping, brand promotion and entertainment."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "For businesses, search engines serve as a useful platform for gathering data, keeping track of competition and marketing. They provide search advertising opportunities that help marketers gain higher search visibility and close sales faster than through SEO alone."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "Search engine advertising is key to improving your digital presence and securing better brand recognition. Most companies, however, dive into it without fully understanding what is SEM. Some are even oblivious to the numerous SEM advertising channels available on the market."
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// ============== B3. What Is Search Engine Marketing? ==============

function WhatIsSearchEngineMarketingBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full px-[80px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white flex-1 max-w-[672px]">
        What Is Search Engine Marketing?
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "SEM is a paid advertising strategy that positions your brand at the top of search results. Unlike SEO, which takes months to mature, SEM delivers instant visibility, targeted traffic, and measurable ROI."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            WellsGroup SEM campaigns are designed to accelerate growth and
            maximize conversions.
          </p>
        </div>
        <GradientCtaButton darkSurface>
          Unlock My Online Potential
        </GradientCtaButton>
      </div>
    </div>
  );
}

function SemDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <WhatAreSearchEnginesBlock />
      <PopularSearchEnginesBlock />
      <WhatIsSearchEngineMarketingBlock />
    </section>
  );
}

// ============== C. Is PPC SEM Essential to My Business? ==============

type AdvantageRow = {
  number: string;
  title: string;
  iconSrc: string;
  body: string;
};

const ppcSemAdvantages: readonly AdvantageRow[] = [
  {
    number: "01",
    title: "Better Brand Recognition",
    iconSrc: icons.semRecognitionIcon,
    body: "Bid on high‑intent keywords and place your brand name in ad headlines, URLs, and descriptions to secure prime visibility in Google search results.",
  },
  {
    number: "02",
    title: "Increased Conversion",
    iconSrc: icons.semConversionIcon,
    body: "Generate near‑instant results with fast ROI. With continuous campaign optimization, WellsGroup ensures sustainable year‑over‑year growth.",
  },
  {
    number: "03",
    title: "Specific Targeting",
    iconSrc: icons.semTargetingIcon,
    body: "Leverage geo‑targeting, ad scheduling, and device targeting to ensure your ads reach the right audience at the right time.",
  },
  {
    number: "04",
    title: "Greater Campaign Control",
    iconSrc: icons.semCampaignIcon,
    body: "Unlike SEO, SEM gives you full control over CTAs, ad schedules, and audience segmentation.",
  },
  {
    number: "05",
    title: "Measurable Growth",
    iconSrc: icons.semGrowthIcon,
    body: "Track CTR, clicks, impressions, and conversions with transparent reporting to identify which ads deliver the highest ROI.",
  },
  {
    number: "06",
    title: "Improved Organic Traffic",
    iconSrc: icons.semOrganicIcon,
    body: "93% of online experiences begin with a search engine. SEM boosts visibility and drives high‑quality traffic to your website.",
  },
];

function AdvantageRowItem({ row }: { row: AdvantageRow }) {
  return (
    <div className="border-b border-[#a0a7b8] flex gap-[48px] items-center pb-[24px] w-full last:border-b-0 last:pb-0">
      <span className="font-sans font-bold leading-[48px] text-[48px] text-[#333] w-[300px] shrink-0">
        {row.number}
      </span>
      <div className="flex flex-1 gap-[24px] items-center min-w-px">
        <div className="border border-[#0f0f0f] flex items-center justify-center rounded-[64px] shrink-0 size-[64px]">
          <img
            alt=""
            aria-hidden="true"
            src={row.iconSrc}
            className="block size-[24px]"
          />
        </div>
        <h3 className="font-display font-extrabold leading-[28px] text-[20px] text-[#0f0f0f]">
          {row.title}
        </h3>
      </div>
      <p className="flex-1 min-w-px font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
        {row.body}
      </p>
    </div>
  );
}

function IsPpcSemEssentialSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
        <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            Is PPC Search Engine Marketing Essential to My Business?
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {"Yes — PPC SEM Is Critical for Sustainable Growth"}
          </p>
        </div>
        <div className="flex flex-col flex-1 gap-[16px]">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Whether you own a local brick‑and‑mortar store, an eCommerce business, or a large enterprise, paid search marketing should be a core part of your digital strategy."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Research shows that it takes seven to thirteen brand interactions before a prospect converts. Google SEM advertising is one of the most cost‑effective ways to build brand familiarity and accelerate the buying process."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Unlike traditional advertising, internet SEM connects your business with highly targeted audience segments. WellsGroup ensures your campaigns deliver measurable outcomes by combining precision targeting with conversion‑focused strategies."
            }
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
          Key Advantages of PPC SEM
        </h2>
        <div className="flex flex-col gap-[24px] w-full">
          {ppcSemAdvantages.map((row) => (
            <AdvantageRowItem key={row.number} row={row} />
          ))}
        </div>
        <BlackCtaButton>Start My SEM PPC Campaign</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== D. WellsGroup SEM PPC Advertising ==============

const semPpcAdvertisingTypes = [
  {
    number: "01",
    title: "Display Advertising",
    body: "Showcase your brand through visually engaging ads across Google’s partner websites. Display campaigns are ideal for building awareness, nurturing long sales cycles, and capturing attention with compelling imagery and messaging.",
  },
  {
    number: "02",
    title: "Google Shopping",
    body: "Highlight your products directly in Google search results with images, prices, and purchase links. Every click is highly qualified, as prospects have already compared product options before engaging.",
  },
  {
    number: "03",
    title: "Remarketing",
    body: "Re‑engage visitors who previously interacted with your website but didn’t convert. Remarketing keeps your brand top‑of‑mind, encouraging return visits and boosting conversion rates at lower costs.",
  },
  {
    number: "04",
    title: "YouTube Advertising",
    body: "Deliver video ads to audiences when they are most engaged. WellsGroup YouTube campaigns combine storytelling with precise targeting to create memorable brand experiences and drive measurable results.",
  },
] as const;

function SemPpcAdvertisingSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex gap-[64px] items-start w-full">
          <div className="flex flex-col flex-1 max-w-[672px] gap-[24px]">
            <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
              WellsGroup SEM PPC Advertising
            </h2>
            <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#a0a7b8]">
              Acquire Highly Targeted Leads With the Right Marketing Tactics
            </p>
          </div>
          <div className="flex flex-col flex-1 gap-[24px]">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {
                "Today’s search engines and customers demand a more targeted approach to keep your brand relevant and competitive. WellsGroup evaluates a wide range of SEM PPC strategies to ensure you invest in proven methods that boost visibility, capture high‑intent audiences, and deliver measurable conversions."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
              {
                "By leveraging multiple PPC advertising formats, WellsGroup helps you reach prospects across different platforms and stages of the buying journey. Each tactic is designed to maximize exposure, accelerate engagement, and drive ROI."
              }
            </p>
          </div>
        </div>
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          Types of SEM PPC Advertising
        </h2>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 2].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {semPpcAdvertisingTypes
                .slice(rowStart, rowStart + 2)
                .map((card) => (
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
        <GradientCtaButton darkSurface>Get Quick Leads Now</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== E. WellsGroup SEM Services (12 cards 4×3) ==============

const semServices = [
  {
    title: "Keyword Research & Strategy",
    body: "Identify high‑value keywords that match customer intent.",
  },
  {
    title: "Amazon PPC",
    body: "Boost product visibility with optimized sponsored ads.",
  },
  {
    title: "Video Advertising",
    body: "Engage audiences with compelling YouTube video campaigns.",
  },
  {
    title: "eCommerce Advertising",
    body: "Drive online sales with targeted eCommerce ad strategies.",
  },
  {
    title: "Social Media Paid Advertising",
    body: "Reach high‑intent buyers across social platforms.",
  },
  {
    title: "Landing Page Conversion",
    body: "Turn traffic into leads with conversion‑focused design.",
  },
  {
    title: "Paid Search Advertising",
    body: "Generate leads with budget‑friendly paid search campaigns.",
  },
  {
    title: "Ads A/B Split Testing",
    body: "Test ad variations to maximize ROI.",
  },
  {
    title: "SEM PPC Management",
    body: "End‑to‑end management for efficient PPC campaigns.",
  },
  {
    title: "Bing & Google Ads Management",
    body: "Dominate search engines with optimized ad strategies.",
  },
  {
    title: "Remarketing",
    body: "Re‑engage past visitors and boost conversions.",
  },
  {
    title: "Search Engine Optimization",
    body: "Improve rankings with integrated SEO + SEM tactics.",
  },
] as const;

function SemServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup SEM Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Supercharge Your Ad Campaigns and Yield Positive Results
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {semServices.slice(rowStart, rowStart + 3).map((card) => (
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
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </section>
  );
}

// ============== F. Why Choose WellsGroup For SEM Services? ==============

const whyChooseSem = [
  {
    number: "01",
    title: "SEM Experts",
    body: "Years of technical expertise for paid and organic strategies.",
  },
  {
    number: "02",
    title: "Diverse Industry Expertise",
    body: "Custom SEM solutions tailored to your sector.",
  },
  {
    number: "03",
    title: "Dedicated Account Managers",
    body: "Close collaboration and regular consultations.",
  },
  {
    number: "04",
    title: "No Long‑Term Commitment",
    body: "Flexible engagement models.",
  },
  {
    number: "05",
    title: "Affordable Pricing",
    body: "Transparent packages for startups and enterprises.",
  },
  {
    number: "06",
    title: "Comprehensive Campaign Reports",
    body: "Full visibility into progress and ROI.",
  },
] as const;

function WhyChooseSemSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For SEM Services?
          </h2>
          <div className="flex flex-col items-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              We Execute Growth Strategies for Sustainable Success
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Partnering with WellsGroup means:
            </p>
          </div>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseSem.slice(rowStart, rowStart + 3).map((card) => (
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
        <GradientCtaButton darkSurface>
          Partner With WellsGroup
        </GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function SemBody() {
  return (
    <>
      <SemLightBlockA />
      <SemDarkBlockB />
      <IsPpcSemEssentialSection />
      <SemPpcAdvertisingSection />
      <SemServicesSection />
      <WhyChooseSemSection />
    </>
  );
}
