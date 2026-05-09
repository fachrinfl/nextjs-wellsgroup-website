/**
 * Pay-Per-Click Marketing body — Figma node 737:34431.
 *
 * The page body is structurally larger than sister service pages —
 * 11 distinct sub-sections grouped into 4 visual blocks:
 *
 *  A. Light rounded panel (`bg-[#fbfbfb] rounded-[64px]`, gap-100):
 *     A1. Accelerate Growth (video + text + black CTA)
 *     A2. Is Your Marketing Falling Short (centered intro, no image)
 *     A3. The Biggest Digital Marketing Challenges (video + 7-bullet
 *         check list in 4+3 cols + black CTA)
 *     A4. Make Every Dollar Count (text + text + black CTA)
 *  B. Dark full-bleed panel (`bg-[#0f0f0f] py-[100px]`, gap-100, NO
 *     rounded corners):
 *     B1. SEO vs. PPC (2-card comparison)
 *     B2. Drive Conversion Fast (2-stat block layout + gradient CTA)
 *     B3. Why PPC Marketing Works (10 cards in 4+4+2 layout + gradient
 *         CTA)
 *  C. Light rounded panel — WellsGroup PPC Marketing Services (12
 *     unnumbered cards 4×3 + black CTA).
 *  D. Dark rounded panel — Why Choose WellsGroup For PPC Services (6
 *     numbered cards 3×2 + gradient CTA).
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Accelerate Growth With Data-Driven PPC ==============

function AccelerateGrowthBlock() {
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
          <source src="/videos/ppc-accelerate.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start justify-center">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Accelerate Growth With Data‑Driven PPC Advertising Campaigns
        </h2>
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "The digital marketing landscape is evolving rapidly, and businesses need fast, effective ways to position their brands in front of high‑converting customers."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "With WellsGroup’s ROI‑driven Pay Per Click (PPC) Management Services, you can reach your ideal audience, drive stronger engagement, and generate qualified leads quickly."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our PPC specialists combine the efficiency of artificial intelligence (AI) with creativity and technical expertise to deliver measurable growth in record time."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Take advantage of WellsGroup’s affordable PPC services and achieve immediate results."
            }
          </p>
        </div>
        <BlackCtaButton>Boost Visibility Overnight</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. Is Your Marketing Falling Short ==============

function MarketingFallingShortBlock() {
  return (
    <div className="flex flex-col gap-[32px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center max-w-[672px]">
        Is Your Marketing Falling Short Despite All the Right Tools?
      </h2>
      <div className="flex flex-col gap-[16px] items-center px-[80px]">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          {
            "Competition is rising at warp speed. From small businesses and franchises to eCommerce and enterprise brands, almost everyone is online — but not everyone is visible."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          {
            "Despite the abundance of advertising tools and digital marketing channels, many companies remain invisible to their target audience. WellsGroup helps you overcome this uphill battle with data‑driven PPC solutions that deliver measurable impact."
          }
        </p>
      </div>
    </div>
  );
}

// ============== A3. The Biggest Digital Marketing Challenges ==============

const challengesCol1 = [
  "Increased Competition",
  "Strict Industry Regulations",
  "Elusive Consumers",
  "High Digital Ad Spending",
] as const;

const challengesCol2 = [
  "Surge In Ad Blockers",
  "Changing Customer Demands",
  "Varying Market Standards",
] as const;

function ChallengeBullet({ label }: { label: string }) {
  return (
    <li className="flex gap-[16px] items-center w-full">
      <div className="block shrink-0">
        <GradientCheckIcon />
      </div>
      <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#333]">
        {label}
      </p>
    </li>
  );
}

function BiggestChallengesBlock() {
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
          <source src="/videos/ppc-challenges.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start justify-center min-w-px">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          The Biggest Digital Marketing Challenges
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "Even established brands can be outpaced by competitors with sharper targeting and more agile strategies. Common challenges include:"
          }
        </p>
        <div className="flex gap-[12px] w-full">
          <ul className="flex flex-col flex-1 gap-[12px]">
            {challengesCol1.map((item) => (
              <ChallengeBullet key={item} label={item} />
            ))}
          </ul>
          <ul className="flex flex-col flex-1 gap-[12px]">
            {challengesCol2.map((item) => (
              <ChallengeBullet key={item} label={item} />
            ))}
          </ul>
        </div>
        <BlackCtaButton>Get My Free Proposal</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A4. Make Every Dollar Count ==============

function MakeEveryDollarCountBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] flex-1 max-w-[672px] whitespace-pre-line">
        {"Make Every Dollar Count\nWith PPC Marketing"}
      </h2>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Take advantage of consumer search opportunities with WellsGroup PPC campaigns. We’ve mastered what PPC is, how it works, and how to ensure online success for diverse industries."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "If you’re unsure whether PPC is right for your company, WellsGroup can guide you through the process and help you explore the many ways PPC can elevate your business."
            }
          </p>
        </div>
        <BlackCtaButton>Capture More Qualified Leads</BlackCtaButton>
      </div>
    </div>
  );
}

function PpcLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <AccelerateGrowthBlock />
      <MarketingFallingShortBlock />
      <BiggestChallengesBlock />
      <MakeEveryDollarCountBlock />
    </section>
  );
}

// ============== B1. SEO vs. PPC ==============

const seoChallenges = [
  "SEO takes time — often 4–6 months to see results.",
  "Only 5.7% of web pages rank in the top 10 within a year.",
  "Even top‑performing pages may take 2–6 months to rank.",
] as const;

const ppcBenefits = [
  "Full Control Of Ad Spend",
  "Precise Targeting At The Right Time",
  "Laser‑Focused Visibility",
  "Faster Customer Conversions",
] as const;

function SeoVsPpcBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full px-[48px]">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          {"SEO vs. PPC: Which Is the Right Strategy for Your Brand?"}
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[120px]">
          {
            "Understanding your target demographics and analyzing their online behavior is essential in deciding whether to focus on organic SEO, Google PPC management, or a combination of both. WellsGroup helps you identify the right mix to maximize visibility and ROI."
          }
        </p>
      </div>
      <div className="flex gap-[48px] items-stretch justify-center w-full">
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Search Engine Optimization (SEO)
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "SEO builds long‑term credibility and organic traffic. It strengthens brand awareness and trust, but it comes with challenges:"
            }
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
            {seoChallenges.map((item) => (
              <li
                key={item}
                className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Marketers relying solely on SEO often struggle to meet timelines.
          </p>
        </article>
        <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[33px] rounded-[32px]">
          <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
            Pay‑Per‑Click (PPC)
          </h3>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "PPC delivers instant visibility and measurable ROI. Over the years, it has proven to be one of the most cost‑effective digital marketing strategies."
            }
          </p>
          <p className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
            Key benefits of WellsGroup PPC marketing include:
          </p>
          <ul className="list-disc ms-[24px] flex flex-col gap-[4px]">
            {ppcBenefits.map((item) => (
              <li
                key={item}
                className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "The best results come from integrated SEO + PPC campaigns, offering maximum visibility, relevant traffic, and long‑term growth."
            }
          </p>
        </article>
      </div>
    </div>
  );
}

// ============== B2. Drive Conversion Fast With WellsGroup PPC ==============

function DriveConversionBlock() {
  return (
    <div className="flex gap-[32px] items-start max-w-[1280px] w-full px-[80px]">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white max-w-[672px] w-[384px]">
        Drive Conversion Fast With WellsGroup PPC
      </h2>
      <div className="flex flex-col flex-1 gap-[24px] pl-[32px]">
        <div className="flex flex-col gap-[12px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Pay per click marketing is one of the most widely used frameworks for generating higher ROI."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            Statistics show:
          </p>
        </div>
        <div className="flex gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[8px] flex-1 max-w-[672px]">
            <span className="font-display font-extrabold leading-[1.1] text-[56px] tracking-[-1px] bg-clip-text text-transparent bg-gradient-to-r from-[#d735ff] to-[#008adf]">
              79%
            </span>
            <p className="font-display font-extrabold leading-[1.2] text-[20px] text-white">
              of marketers find paid search beneficial.
            </p>
          </div>
          <div className="flex flex-col gap-[8px] flex-1 max-w-[672px]">
            <span className="font-display font-extrabold leading-[1.1] text-[56px] tracking-[-1px] bg-clip-text text-transparent bg-gradient-to-r from-[#d735ff] to-[#008adf]">
              62%
            </span>
            <p className="font-display font-extrabold leading-[1.2] text-[20px] text-white">
              of businesses plan to increase PPC budgets to attract new
              customers.
            </p>
          </div>
        </div>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {
            "With WellsGroup PPC management, you gain the expertise to launch profitable campaigns and accelerate growth."
          }
        </p>
        <GradientCtaButton darkSurface>Grow My Leads Today</GradientCtaButton>
      </div>
    </div>
  );
}

// ============== B3. Why PPC Marketing Works For Your Business ==============

const whyPpcWorksRow1 = [
  {
    title: "Low Barrier To Entry",
    body: "Easy setup, fast launch.",
  },
  {
    title: "Improved Brand Visibility",
    body: "Appear where your customers spend time.",
  },
  {
    title: "Granular Targeting",
    body: "Reach audiences by behavior, demographics, and location.",
  },
  {
    title: "Fast Results",
    body: "See measurable outcomes from day one.",
  },
] as const;

const whyPpcWorksRow2 = [
  {
    title: "Quick Experimentation",
    body: "A/B testing to optimize conversions.",
  },
  {
    title: "One‑Time Campaign Promotions",
    body: "Cost‑effective short‑term campaigns.",
  },
  {
    title: "Immediate And Consistent Traffic",
    body: "Boost exposure and clicks instantly.",
  },
  {
    title: "Expansive Traction Channels",
    body: "Leverage Google, social, and eCommerce platforms.",
  },
] as const;

const whyPpcWorksRow3 = [
  {
    title: "Trackable Data",
    body: "Transparent reporting with measurable KPIs.",
  },
  {
    title: "Total Customization",
    body: "Tailored campaigns aligned with your goals.",
  },
] as const;

function WhyPpcWorksCard({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start px-[25px] py-[33px] rounded-[32px]">
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {body}
      </p>
    </article>
  );
}

function WhyPpcWorksBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full px-[80px]">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
          Why PPC Marketing Works For Your Business
        </h2>
        <div className="flex flex-col gap-[16px] items-center">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Drive Qualified Leads At Lower Costs
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            {
              "WellsGroup PPC services create valuable opportunities to connect your brand with high‑intent customers."
            }
          </p>
          <p className="font-sans font-bold leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
            Key Benefits:
          </p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-x-[48px] gap-y-[32px] w-full">
        {[...whyPpcWorksRow1, ...whyPpcWorksRow2].map((card) => (
          <WhyPpcWorksCard
            key={card.title}
            title={card.title}
            body={card.body}
          />
        ))}
        {whyPpcWorksRow3.map((card, index) => (
          <article
            key={card.title}
            className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] ${index === 0 ? "col-start-2" : ""}`}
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
      <GradientCtaButton darkSurface>Get Quick Leads Now</GradientCtaButton>
    </div>
  );
}

function PpcDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] w-full">
      <SeoVsPpcBlock />
      <DriveConversionBlock />
      <WhyPpcWorksBlock />
    </section>
  );
}

// ============== C. WellsGroup PPC Marketing Services (12 cards 4×3) ==============

const ppcServices = [
  {
    title: "Keyword Research & Analysis",
    body: "Identify high‑value search terms and refine targeting to capture your ideal audience.",
  },
  {
    title: "Landing Page Conversion Optimization",
    body: "Craft persuasive headlines, CTAs, and content that drive measurable conversions.",
  },
  {
    title: "PPC Campaign Management",
    body: "End‑to‑end campaign setup, monitoring, and optimization for maximum ROI.",
  },
  {
    title: "Paid Search Advertising",
    body: "Position your brand at the top of search results with precision targeting.",
  },
  {
    title: "Ads A/B Split Testing",
    body: "Test and optimize ad variations to maximize performance and conversion rates.",
  },
  {
    title: "Conversion Rate Optimization",
    body: "Boost ROI by refining user journeys and lead capture strategies.",
  },
  {
    title: "Bing & Google Ads Management",
    body: "Optimize campaigns across major platforms to expand reach and engagement.",
  },
  {
    title: "Social Media Strategy",
    body: "Engage audiences on Facebook, LinkedIn, YouTube, and more with tailored ads.",
  },
  {
    title: "Nextdoor Advertising",
    body: "Connect with local communities through hyper‑targeted neighborhood campaigns.",
  },
  {
    title: "Remarketing Campaigns",
    body: "Re‑engage past visitors and convert high‑value leads at lower costs.",
  },
  {
    title: "Amazon PPC",
    body: "Boost eCommerce visibility and sales with optimized Amazon ads.",
  },
  {
    title: "YouTube Ads",
    body: "Deliver memorable video campaigns with advanced targeting and remarketing.",
  },
] as const;

function PpcServicesSection() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center">
            WellsGroup PPC Marketing Services
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
            Create Compelling Ads That Generate Quantifiable Returns
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3, 6, 9].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {ppcServices.slice(rowStart, rowStart + 3).map((card) => (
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

// ============== D. Why Choose WellsGroup For PPC Services ==============

const whyChoosePpc = [
  {
    number: "01",
    title: "No Long‑Term Contracts",
    body: "Flexible, performance‑based engagement.",
  },
  {
    number: "02",
    title: "Detailed Reporting",
    body: "Transparent insights with real‑time analytics.",
  },
  {
    number: "03",
    title: "Certified Google Partner Expertise",
    body: "Campaigns managed by certified specialists.",
  },
  {
    number: "04",
    title: "Affordable Pricing",
    body: "Cost‑effective solutions tailored to your budget.",
  },
  {
    number: "05",
    title: "Human‑Driven AI",
    body: "Combining AI efficiency with human creativity.",
  },
  {
    number: "06",
    title: "Dedicated PPC Specialists",
    body: "A single point of contact for seamless campaign management.",
  },
] as const;

function WhyChoosePpcSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center">
            Why Choose WellsGroup For PPC Services
          </h2>
          <div className="flex flex-col gap-[16px] items-center">
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
              Leverage Our Technical Expertise To Grow Your Client Base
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
              {whyChoosePpc.slice(rowStart, rowStart + 3).map((card) => (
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
        <GradientCtaButton darkSurface>Partner With WellsGroup</GradientCtaButton>
      </div>
    </section>
  );
}

// ============== Composed export ==============

export function PpcMarketingBody() {
  return (
    <>
      <PpcLightBlockA />
      <PpcDarkBlockB />
      <PpcServicesSection />
      <WhyChoosePpcSection />
    </>
  );
}
