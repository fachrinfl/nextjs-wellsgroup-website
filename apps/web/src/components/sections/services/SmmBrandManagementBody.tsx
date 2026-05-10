/* eslint-disable @next/next/no-img-element */
/**
 * Social Media Brand Management body — Figma node 835:46185.
 *
 * Layout uses 4 outer panels packing 9 sub-sections:
 *  A. Light rounded panel (gap-100):
 *     A1. Consistent Social Media Brand Management
 *         (heading-only-left + 2-paragraph body+CTA-right + black CTA)
 *     A2. What Is Social Media Branding?
 *         (video left + heading + 4-paragraph body + black CTA right)
 *     A3. Marketing Your Brand On Social Media: More Than A Trend
 *         (heading-only-left + 3-paragraph body, NO CTA)
 *  B. Dark FULL-WIDTH non-rounded band (gap-100):
 *     B1. The Role Of Social Media Branding (centered intro +
 *         4 gradient-check items 2×2 + closing paragraph, NO CTA)
 *     B2. Define Your Leadership Brand With WellsGroup
 *         (heading-left + 2-paragraph body+CTA-right + gradient CTA)
 *     B3. WellsGroup Social Media Brand Management Process
 *         (centered H2 + 5 numbered cards 3+2 + gradient CTA)
 *  C. Light rounded panel (gap-100):
 *     C1. Social Media Platforms WellsGroup Manages For Branding
 *         (8 platform-icon cards 4×2 + black CTA) — Snapchat is
 *         replaced by Nextdoor on this page.
 *     C2. WellsGroup Social Media Branding Services
 *         (9 unnumbered cards 3×3 + black CTA)
 *  D. Dark rounded — Why Choose WellsGroup For Social Media
 *     Management Services? (6 numbered cards 3×2 + gradient CTA)
 *     Identical content to parent SMM-Management Sec 10. The H2
 *     keeps the Figma copy bug ("Management" not "Brand Management").
 */

import {
  BlackCtaButton,
  GradientCheckIcon,
  GradientCtaButton,
} from "@/components/sections/services/SectionPrimitives";

// ============== A1. Consistent Social Media Brand Management ==============

function ConsistentBrandMgmtBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Consistent Social Media Brand Management
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          Strengthen Your Brand Identity And Build Lasting Trust
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "The impression your brand makes on prospects and customers through social media directly shapes its strength and long‑term success. Struggling with inconsistency? WellsGroup helps you maintain a unified brand image, establish thought leadership, and create a voice that resonates across every platform."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
            {
              "Our social media brand management services ensure your business develops a consistent brand voice, engages the right audience, and fosters lifelong customer relationships. By combining authentic content, platform‑specific strategies, and boosted posts, WellsGroup positions your brand as a trusted leader in the digital space."
            }
          </p>
        </div>
        <BlackCtaButton>Create My Consistent Brand Voice</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A2. What Is Social Media Branding? ==============

function WhatIsSmmBrandingBlock() {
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
          <source src="/videos/smm-brand-what-is.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="flex flex-col w-[608px] gap-[32px] items-start">
        <div className="flex flex-col gap-[24px] w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
            What Is Social Media Branding?
          </h2>
          <div className="flex flex-col gap-[16px] w-full">
            <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#333]">
              Shape Perception And Build Online Trust
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "Social media brand management is the strategic use of integrated brand marketing and promotion services that align with your brand persona to attract, engage, and expand your target market."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "At WellsGroup, we identify your unique brand voice and image, then create a customized brand guide and launch platform‑specific strategies that ensure your message resonates consistently across every channel."
              }
            </p>
            <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
              {
                "The ultimate goal of our brand management services is to deliver and reinforce your key message, creating a cohesive brand experience that builds trust, strengthens recognition, and drives long‑term success."
              }
            </p>
          </div>
        </div>
        <BlackCtaButton>Create My Consistent Brand Experience</BlackCtaButton>
      </div>
    </div>
  );
}

// ============== A3. Marketing Your Brand On Social Media ==============

function MarketingYourBrandBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f]">
          Marketing Your Brand On Social Media: More Than A Trend
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-[#0f0f0f]">
          {"Build Consistency, Trust, And Long‑Term Success"}
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "No matter your business size, industry, or stage of growth, digital brand management is essential to creating positive brand sentiment and building a loyal online community."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "When marketing your brand across social platforms, inconsistencies in messaging, tone of voice, design, or even review responses can quickly erode trust. These mismatched identities weaken customer perception and cause disengagement."
          }
        </p>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333]">
          {
            "WellsGroup provides laser‑focused brand management to ensure consistency, communicate your brand’s true value, and develop strong, lasting relationships with your audience."
          }
        </p>
      </div>
    </div>
  );
}

function SmmBrandLightBlockA() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <ConsistentBrandMgmtBlock />
      <WhatIsSmmBrandingBlock />
      <MarketingYourBrandBlock />
    </section>
  );
}

// ============== B1. The Role Of Social Media Branding ==============

const roleItems: ReadonlyArray<readonly [string, string]> = [
  ["Raise Brand Awareness", "Grow Social Media Following"],
  ["Differentiate From Competitors", "Drive More Conversions"],
] as const;

function RoleOfBrandingBlock() {
  return (
    <div className="flex flex-col gap-[24px] items-center max-w-[1280px] w-full">
      <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-[650px]">
        The Role Of Social Media Branding In Your Marketing Strategy
      </h2>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
        {
          "Social media branding is more than aesthetics — it’s a strategic driver of growth. WellsGroup’s promotion services support your Search Engine Marketing (SEM), Conversion Rate Optimization (CRO), and broader digital marketing efforts by expanding content distribution and lead generation opportunities."
        }
      </p>
      <p className="font-sans font-semibold leading-[1.6] text-[16px] text-white text-center w-full">
        Effective branding strategies open doors to:
      </p>
      <div className="flex justify-between px-[180px] w-full">
        {roleItems.map((col, idx) => (
          <ul key={idx} className="flex flex-col flex-1 gap-[12px] items-start">
            {col.map((label) => (
              <li
                key={label}
                className="flex gap-[16px] items-center"
              >
                <GradientCheckIcon />
                <span className="font-sans font-semibold leading-[1.6] text-[16px] text-[#a0a7b8]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px]">
        {
          "As more businesses turn to social media as a revenue booster, many struggle to identify the right platforms and tactics. This is where WellsGroup’s Social Media Brand Managers step in — guiding platform choices and aligning them with your strategic business goals."
        }
      </p>
    </div>
  );
}

// ============== B2. Define Your Leadership Brand ==============

function DefineLeadershipBrandBlock() {
  return (
    <div className="flex gap-[64px] items-start max-w-[1280px] w-full">
      <div className="flex flex-col flex-1 gap-[16px] items-start">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white">
          Define Your Leadership Brand With WellsGroup
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[18px] text-white">
          Point Your Business In The Right Direction
        </p>
      </div>
      <div className="flex flex-col flex-1 gap-[32px] items-start">
        <div className="flex flex-col gap-[16px] w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Does your current branding strategy truly match your audience and goals? WellsGroup helps you establish authority, build trust, and amplify your brand voice with a structured brand management process."
            }
          </p>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
            {
              "Our consultants work closely with your team to uncover your authentic brand identity and position your business as a trusted industry leader across social media channels."
            }
          </p>
        </div>
        <GradientCtaButton darkSurface>
          Create My Leadership Brand Strategy
        </GradientCtaButton>
      </div>
    </div>
  );
}

// ============== B3. SMM Brand Management Process — 5 numbered cards 3+2 ==============

type ProcessCard = {
  number: string;
  title: React.ReactNode;
  body: string;
};

const processCards: readonly ProcessCard[] = [
  {
    number: "01",
    title: "Platform Selection & Market Research ",
    body: "In‑depth competitor analysis and audience insights to choose the right platforms.",
  },
  {
    number: "02",
    title: "Branding Strategy Development",
    body: "Define your brand voice, tone, and guidelines for each channel.",
  },
  {
    number: "03",
    title: (
      <span className="whitespace-pre-wrap">
        {"On‑Brand Design, \nContent & Ads "}
      </span>
    ),
    body: "Optimized profiles, creative visuals, and ad campaigns that reflect your identity.",
  },
  {
    number: "04",
    title: "Online Reputation Management ",
    body: "Monitor interactions, respond to feedback, and launch campaigns to strengthen trust.",
  },
  {
    number: "05",
    title: "Ongoing Monitoring & Analytics",
    body: "Track performance, measure growth, and refine strategies with actionable insights.",
  },
];

function ProcessCardItem({
  card,
  width,
}: {
  card: ProcessCard;
  width?: string;
}) {
  return (
    <article
      className={`bg-[#333] flex flex-col gap-[12px] items-start px-[25px] py-[33px] rounded-[32px] self-stretch ${
        width ?? "flex-[1_0_0]"
      }`}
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
  );
}

function BrandMgmtProcessBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center w-full">
          WellsGroup Social Media Brand Management Process
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center">
          A Holistic Approach To Maintaining Your Online Profiles
        </p>
      </div>
      <div className="flex flex-col gap-[32px] w-full">
        <div className="flex gap-[32px] items-start justify-center w-full">
          {processCards.slice(0, 3).map((card) => (
            <ProcessCardItem key={card.number} card={card} />
          ))}
        </div>
        <div className="flex gap-[32px] items-start justify-center w-full">
          {processCards.slice(3, 5).map((card) => (
            <ProcessCardItem
              key={card.number}
              card={card}
              width="w-[405.333px]"
            />
          ))}
        </div>
      </div>
      <GradientCtaButton darkSurface>
        Drive Traffic With Smart Social Tactics
      </GradientCtaButton>
    </div>
  );
}

function SmmBrandDarkBlockB() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col gap-[100px] items-center py-[100px] overflow-clip w-full">
      <RoleOfBrandingBlock />
      <DefineLeadershipBrandBlock />
      <BrandMgmtProcessBlock />
    </section>
  );
}

// ============== C1. Platforms For Branding ==============

type BrandPlatformCard = {
  iconSrc?: string;
  iconAlt: string;
  iconNode?: React.ReactNode;
  title: string;
  body: string;
  whitePillBg?: boolean;
};

function NextdoorMark() {
  return (
    <div className="bg-[#00b246] flex items-center justify-center rounded-[12px] size-[48px] shrink-0">
      <span
        className="font-display font-extrabold text-white"
        style={{ fontSize: 28, lineHeight: 1 }}
      >
        N
      </span>
    </div>
  );
}

const brandPlatformCards: readonly BrandPlatformCard[] = [
  {
    iconSrc: "/icons/social-platforms/facebook.png",
    iconAlt: "Facebook",
    title: "Facebook Branding",
    body: "Broaden reach and facilitate quick customer interaction.",
  },
  {
    iconSrc: "/icons/social-platforms/twitter-x.png",
    iconAlt: "Twitter",
    title: "Twitter Branding",
    body: "Build authority with optimized profiles and ad strategies.",
  },
  {
    iconSrc: "/icons/social-platforms/instagram.png",
    iconAlt: "Instagram",
    title: "Instagram Branding ",
    body: "Visual storytelling with consistent feeds and UGC.",
  },
  {
    iconSrc: "/icons/social-platforms/linkedin.png",
    iconAlt: "LinkedIn",
    title: "LinkedIn Branding ",
    body: "Establish thought leadership and professional credibility.",
  },
  {
    iconSrc: "/icons/social-platforms/youtube.png",
    iconAlt: "YouTube",
    title: "YouTube Branding ",
    body: "Video campaigns that drive traffic, leads, and conversions.",
  },
  {
    iconSrc: "/icons/social-platforms/pinterest.png",
    iconAlt: "Pinterest",
    title: "Pinterest Branding ",
    body: "Humanize your brand with behind‑the‑scenes content.",
    whitePillBg: true,
  },
  {
    iconNode: <NextdoorMark />,
    iconAlt: "Nextdoor",
    title: "Nextdoor Branding ",
    body: "Connect with local communities and neighborhoods.",
  },
  {
    iconSrc: "/icons/social-platforms/tiktok.png",
    iconAlt: "TikTok",
    title: "TikTok Branding",
    body: "Trend‑driven campaigns that capture attention.",
  },
];

function BrandPlatformCardItem({ card }: { card: BrandPlatformCard }) {
  return (
    <article className="bg-[#333] flex flex-col flex-1 gap-[12px] items-start p-[25px] rounded-[32px] self-stretch">
      {card.iconNode ? (
        card.iconNode
      ) : card.whitePillBg ? (
        <div className="bg-white flex items-center justify-center rounded-[48px] size-[48px] shrink-0">
          <img
            alt={card.iconAlt}
            src={card.iconSrc}
            className="block size-[36px] object-contain"
          />
        </div>
      ) : (
        <img
          alt={card.iconAlt}
          src={card.iconSrc}
          className="block size-[48px] object-contain shrink-0"
        />
      )}
      <h3 className="font-display font-extrabold leading-[32px] text-[24px] text-white">
        {card.title}
      </h3>
      <p className="font-sans font-normal leading-[1.6] text-[14px] text-[#a0a7b8]">
        {card.body}
      </p>
    </article>
  );
}

function BrandPlatformsBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center whitespace-pre-wrap w-full">
          {"Social Media Platforms \nWellsGroup Manages For Branding"}
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center">
          {"Achieve High‑Quality Recognition With Any Budget"}
        </p>
      </div>
      <ul className="flex flex-col gap-[32px] w-full">
        {[0, 4].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {brandPlatformCards.slice(rowStart, rowStart + 4).map((card) => (
              <BrandPlatformCardItem key={card.iconAlt} card={card} />
            ))}
          </li>
        ))}
      </ul>
      <BlackCtaButton>Boost Your Social Media Impact</BlackCtaButton>
    </div>
  );
}

// ============== C2. SMM Branding Services — 9 unnumbered cards 3×3 ==============

const brandingServices: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "Social Media Marketing ",
    body: "Build a strong online presence with tailored strategies that amplify awareness and engagement.",
  },
  {
    title: "Social Media Management",
    body: "Maintain consistency, manage interactions, and humanize your brand across platforms.",
  },
  {
    title: "Social Media Advertising",
    body: "Precision targeting with paid campaigns that maximize ROI and conversions.",
  },
  {
    title: "Follower Growth",
    body: "Expand your community with proven tactics that attract and retain loyal audiences.",
  },
  {
    title: "Social Media SEO",
    body: "Align content with keyword intent to boost visibility and drive qualified traffic.",
  },
  {
    title: "Website Design & Development",
    body: "Seamless digital experiences that reflect your brand and convert visitors into customers.",
  },
  {
    title: "Video Production ",
    body: "Engaging video content that tells your story and strengthens brand recognition.",
  },
  {
    title: "Content Writing ",
    body: "High‑value posts and copywriting that capture attention and encourage interaction.",
  },
  {
    title: "Reputation Management ",
    body: "Active monitoring and engagement to protect and elevate your brand image.",
  },
];

function BrandingServicesBlock() {
  return (
    <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
      <div className="flex flex-col gap-[24px] items-center w-full">
        <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
          WellsGroup Social Media Branding Services
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] text-center whitespace-pre-wrap">
          {
            "WellsGroup delivers full‑service social media branding solutions designed to strengthen your identity, expand reach, and drive measurable growth. \nOur team combines creativity, analytics, and platform expertise to ensure your brand stands out \nand connects authentically with your audience."
          }
        </p>
      </div>
      <ul className="flex flex-col gap-[48px] w-full">
        {[0, 3, 6].map((rowStart) => (
          <li
            key={rowStart}
            className="flex gap-[48px] items-stretch justify-center w-full"
          >
            {brandingServices.slice(rowStart, rowStart + 3).map((card) => (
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
  );
}

function SmmBrandLightBlockC() {
  return (
    <section className="bg-[#fbfbfb] flex flex-col gap-[100px] items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <BrandPlatformsBlock />
      <BrandingServicesBlock />
    </section>
  );
}

// ============== D. Why Choose WellsGroup ==============

const whyChooseBrand = [
  {
    number: "01",
    title: "Custom Packages ",
    body: "Tailored solutions aligned with your business model.",
  },
  {
    number: "02",
    title: "Human‑Driven AI",
    body: "Smarter data analysis combined with expert human insights.",
  },
  {
    number: "03",
    title: "No Long‑Term Contracts ",
    body: "Flexible agreements built on proven results.",
  },
  {
    number: "04",
    title: "Dedicated Account Managers",
    body: "Specialists who understand your brand and audience.",
  },
  {
    number: "05",
    title: "Affordable Services",
    body: "Cost‑effective solutions for startups and enterprises.",
  },
  {
    number: "06",
    title: "Detailed Campaign Reports ",
    body: "Transparent insights into engagement, reach, and ROI.",
  },
] as const;

function WhyChooseSmmBrandSection() {
  return (
    <section className="bg-[#0f0f0f] flex flex-col items-center px-[80px] py-[100px] rounded-[64px] w-full">
      <div className="flex flex-col gap-[48px] items-center max-w-[1280px] w-full">
        <div className="flex flex-col gap-[24px] items-center w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-white text-center whitespace-pre-wrap">
            {"Why Choose WellsGroup \nFor Social Media Management Services?"}
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8] text-center px-[80px] whitespace-pre-wrap">
            {
              "Partnering with WellsGroup means gaining access to scalable solutions, transparent reporting, and expert guidance \nthat adapt to your business needs."
            }
          </p>
        </div>
        <ul className="flex flex-col gap-[48px] w-full">
          {[0, 3].map((rowStart) => (
            <li
              key={rowStart}
              className="flex gap-[48px] items-stretch justify-center w-full"
            >
              {whyChooseBrand.slice(rowStart, rowStart + 3).map((card) => (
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

export function SmmBrandManagementBody() {
  return (
    <>
      <SmmBrandLightBlockA />
      <SmmBrandDarkBlockB />
      <SmmBrandLightBlockC />
      <WhyChooseSmmBrandSection />
    </>
  );
}
