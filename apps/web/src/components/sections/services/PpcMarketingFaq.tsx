"use client";
import { ToggleIcon } from "@/components/ui/ToggleIcon";
import { useState } from "react";

/**
 * Pay-Per-Click Marketing FAQ — Figma node 737:34431 (FAQ section
 * 737:35750). 18 verbatim Q&As. Figma renders all 18 expanded;
 * production opens just the first row to keep the section digestible.
 */

type FaqRow = {
  question: string;
  answer: string;
};

const rows: readonly FaqRow[] = [
  {
    question: "What Is PPC?",
    answer:
      "PPC is the acronym for pay-per-click. It’s a digital marketing tactic and it buys web traffic to your website. You, the advertiser, pays a small fee each time one of your ads is clicked on by a user. Search engine advertising is the most popular form of PPC campaign management services. However, many other platforms such as the social media giant Facebook, now offer PPC ad models. You can promote your company in search results, on websites and across social media platforms. PPC ads can feature text, images and video.",
  },
  {
    question: "Will My Target Market Click On PPC Ads?",
    answer:
      "Ads that appear in search results are targeted to meet a specific audience and often earn almost half of all page clicks. Users who click on paid ads are usually ready to make a decision and, therefore, more likely to buy a product or service, compared to an organic visitor. With PPC ads, your ads are targeted to the online users searching for your type of business. This can make a significant impact on your bottom line.",
  },
  {
    question: "How Much Does A PPC Campaign Cost?",
    answer:
      "The cost of running a PPC ad campaign varies. Different cost factors include your industry type, business type and business size. These will influence the pricing of your PPC ad campaign. Pricing can also be affected by the type of strategy your AdWords PPC agency is rolling out. However, expect to spend up to $5,000 per month for a small-to-medium company. This price includes both your ad spend and professional services from your chosen PPC agency.",
  },
  {
    question: "Do You Provide PPC Audits?",
    answer:
      "Yes. Our PPC advertising firm ensures all aspects of your PPC campaign align with your goals and adhere to industry regulations. We perform in-depth PPC audits to determine possible campaign issues, adjust your strategy and make your campaign more effective. Our paid search specialists evaluate your key performance indicators (KPIs), account structure, remarketing techniques and analytics.",
  },
  {
    question: "What Is Included In A PPC Audit?",
    answer:
      "A PPC audit is a comprehensive evaluation of your paid advertising account. It reviews campaign structure, keyword performance, ad relevance, landing page experience and tracking accuracy. Our PPC campaign audit uncovers inefficiencies, budget leaks and missed opportunities. Based on the results, our pay per click management agency delivers actionable recommendations to optimize performance and lower your cost per acquisition.",
  },
  {
    question: "How Do I Budget For PPC Campaigns?",
    answer:
      "Your PPC costs must be calculated based on your bid, your targeting and your ad quality. The amount of money you’re willing to spend for a user to click on your ad is called your bid. You enter your bid into an ad auction and the highest bidder wins, so you could end up paying less than your bid amount, but never more. Targeting factors include all aspects of your goal, from the keywords you’re ranking for to the demographics of your audience. The more competitively you want to target, the higher the costs. For instance, bidding on a very competitive keyword costs more because it features a higher cost-per-click (CPC). Google also monitors the quality of your ads. If your ad quality is high, you can often maintain lower costs because Google will rank your ad ahead of competitors with low-quality ads. Understanding and accounting for all of these factors is how you determine your PPC budget. Contact our PPC marketing company today and get a personalized ad strategy that fits your needs and budget.",
  },
  {
    question: "Why Should I Advertise With PPC Ads?",
    answer:
      "PPC (Pay‑Per‑Click) is a flexible online advertising method that lets you create a budget and adjust it at any time necessary. Most importantly, you can target your ideal audience directly, which is impossible with traditional advertising or digital marketing campaigns. The insights gleaned from the data tracked from PPC campaigns are invaluable because they give you a better idea of your users’ behavior. Your paid advertising campaigns appear ahead of all organic search results, helping you instantly outrank your competitors and support your search engine optimization (SEO) efforts.",
  },
  {
    question: "Is PPC Suitable For Small Businesses?",
    answer:
      "Absolutely. Enlisting the services of a reputable PPC ads agency can be a smart move for small businesses, especially those looking to compete in crowded markets. With careful budget control and well-targeted campaigns, your pay per click company can get your ads in front of the right people at the right time. Even with a modest spend, you can test what works, see immediate traffic and adjust quickly based on performance.",
  },
  {
    question: "How Long Does It Take To See Results From PPC?",
    answer:
      "Any AdWords PPC agency would agree that PPC’s biggest advantage is speed. You can launch a campaign and start seeing traffic within hours. Real success, such as increasing conversions or lowering your cost per click, however, often takes ongoing testing and refinement. Partner with our pay per click agency and we’ll help you achieve measurable results through a data-driven approach.",
  },
  {
    question: "How Do I Know If My PPC Campaign Is Working?",
    answer:
      "Our pay per click marketing agency provides detailed monthly reports to ensure you stay on top of your PPC campaign performance. Beyond basic reporting, our PPC specialists deliver comprehensive analytics and actionable insights to provide complete visibility into your marketing investment.",
  },
  {
    question:
      "Can I Manage PPC On My Own, or Should I Hire A Pay Per Click Company",
    answer:
      "If you’re comfortable with data, testing and staying current on ad platform changes, you can definitely run a basic PPC advertising campaign yourself. However, managing PPC effectively takes time, strategy and continuous optimization. An expert pay per click management company can help maximize your ad budget and avoid costly mistakes. Schedule a call with our PPC ads agency and let’s talk about your advertising needs.",
  },
  {
    question: "Can I Run PPC Ads Without A Website?",
    answer:
      "Technically, yes, you can run paid ads that link to a social media profile or use features such as Google’s Local Service Ads, which don’t require a traditional website. However, your options will be limited. A website (or at least a well-built landing page) gives you control over the user journey and helps you track conversions more effectively. If you don’t have a website yet, our pay per click advertising agency can help you. WellsGroup is a full-service online marketing firm that offers complete web solutions, including web design and development, SEO, content writing and reputation management.",
  },
  {
    question: "How Often Should I Check or Update My PPC Campaigns?",
    answer:
      "Ideally, you should monitor your campaigns at least weekly, daily if you’re in a competitive niche or running time-sensitive promotions. The digital landscape changes quickly. New competitors jump in, audience behavior shifts and your budget can burn fast without careful oversight. Our affordable PPC management company can take care of the technical work for you so you can focus on running your business.",
  },
  {
    question: "What Should I Look For In A PPC Marketing Agency?",
    answer:
      "Choose an affordable PPC management agency that focuses on strategy, not just campaign setup. A good PPC marketing company should ask smart questions about your business goals, customer behavior and budget. Additionally, they should provide a clear optimization plan and prioritize transparent reporting.",
  },
  {
    question: "What Makes WellsGroup Stand Out?",
    answer:
      "Our PPC advertising agency believes in owning our clients’ voices and we work hard to show it. During our initial consultation, we determine your marketing goals and existing campaign performance to provide you with data-driven recommendations. Our pay per click consultant schedules monthly meetings with your project managers and keeps our lines open to discuss your PPC campaign strategy at your convenience.",
  },
  {
    question: "Do You Provide Multi‑Location PPC Advertising?",
    answer:
      "Yes. Our PPC management firm develops a multi-location PPC structure to maximize your ad spend and deliver custom PPC ads to your target demographics. We organize your PPC campaign per ad group and location, localize your callout extensions and site links and create personalized ad copies.",
  },
  {
    question: "What Is A Remarketing Strategy And Why Is It Important?",
    answer:
      "A remarketing strategy targets users who previously visited your website but didn’t convert. It helps you re-engage interested prospects through tailored PPC ads across search engines and social media. This approach increases brand recall and conversion rates by keeping your business top of mind. Our PPC consulting experts create strategic remarketing campaigns to boost conversions while minimizing ad spend.",
  },
  {
    question: "What Is PPC AdWords Management?",
    answer:
      "PPC AdWords management (now called Google Ads management) involves setting up, optimizing and continuously improving your ad campaigns on Google’s network. Our pay per click marketing agency monitors keyword bids, ad placements and Quality Scores to ensure you get the best visibility at the lowest cost. Expert PPC management services ensure your budget is used efficiently while achieving measurable results.",
  },
];

function FaqRowItem({
  row,
  isOpen,
  onToggle,
}: {
  row: FaqRow;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#a0a7b8] border-solid flex flex-col gap-[12px] items-start pb-[24px] relative shrink-0 w-full">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex gap-[12px] items-start relative shrink-0 w-full text-left cursor-pointer rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f0f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f4f1]"
      >
        <p className="flex-[1_0_0] font-display font-extrabold leading-[28px] min-w-px text-[20px] text-[#0f0f0f] whitespace-pre-wrap">
          {row.question}
        </p>
        <ToggleIcon expanded={isOpen} />
      </button>
      {isOpen ? (
        <div className="subservices-enter flex flex-col items-start relative shrink-0 w-full">
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#333] w-full">
            {row.answer}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function PpcMarketingFaq() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set([0]),
  );

  const toggle = (index: number) => {
    setOpenIndices((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="bg-[#f6f4f1] flex flex-col items-center p-[80px] relative shrink-0 rounded-[64px] w-full">
      <div className="flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-[940px]">
        <div className="flex flex-col gap-[24px] items-center relative shrink-0 w-full">
          <h2 className="font-display font-extrabold leading-[1.2] text-[36px] text-[#0f0f0f] text-center w-full">
            Frequently Asked Questions
          </h2>
          <p className="font-sans font-normal leading-[1.6] text-[16px] text-center text-[#333] w-full">
            Find answers to common questions about our services, approach, and
            how we design, build, and operate reliable digital systems tailored
            to your business needs.
          </p>
        </div>

        <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          {rows.map((row, index) => (
            <FaqRowItem
              key={index}
              row={row}
              isOpen={openIndices.has(index)}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
