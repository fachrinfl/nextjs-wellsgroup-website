"use client";
/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/lib/figma-assets";

export function NewsletterCta() {
  return (
    <div className="content-stretch flex flex-col items-center pt-[48px] relative shrink-0 w-full">
      <div className="border border-[rgba(0,0,0,0)] border-solid content-stretch flex flex-col gap-[16px] items-start max-w-[1280px] overflow-clip p-[48px] relative rounded-[48px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-full">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none rounded-[48px]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[48px]">
            <img
              alt=""
              className="absolute h-[252.27%] left-[33.59%] max-w-none top-[-56.45%] w-[90.16%]"
              src={figmaAssets.imgFin}
            />
          </div>
          <div className="absolute bg-[rgba(29,15,8,0.3)] inset-0 rounded-[48px]" />
        </div>
        <div className="-translate-x-1/2 absolute bg-[rgba(122,92,255,0.3)] blur-[66px] h-[743px] left-[calc(50%+978px)] top-[-579px] w-[1106px]" />
        <div className="-translate-x-1/2 absolute bg-gradient-to-r blur-[66px] from-[#d735ff] h-[743px] left-[calc(50%-502px)] to-[#008adf] top-[-79px] w-[1106px]" />
        <div className="-translate-x-1/2 absolute blur-[66px] h-[743px] left-[calc(50%-502px)] top-[-79px] w-[1106px]" />

        <div className="relative shrink-0">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center justify-center relative size-full">
            <p
              className="font-display font-extrabold leading-[1.2] relative shrink-0 text-[36px] text-white whitespace-nowrap"
              style={{
                textBoxTrim: "trim-both",
                textBoxEdge: "cap alphabetic",
              }}
            >
              Stay Ahead with WellsGroup Insights
            </p>
          </div>
        </div>

        <div className="relative shrink-0 w-[640px]">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
            <p className="flex-[1_0_0] font-sans font-normal leading-[1.6] min-w-px not-italic relative text-[18px] text-[color:#f6f4f1]">
              Get exclusive updates on technology operations, AI visibility
              strategies, and digital growth frameworks delivered straight to
              your inbox.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-[32px] h-[58px] items-start relative shrink-0 w-full"
        >
          <label className="bg-[#f6f4f1] flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[24px] rounded-[16px]">
            <span className="sr-only">Your Name</span>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              autoComplete="name"
              className="flex-1 min-w-px bg-transparent border-0 outline-none font-sans font-normal text-[14px] text-[#333] placeholder:text-[#a0a7b8]"
            />
          </label>
          <label className="bg-[#f6f4f1] flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[24px] rounded-[16px]">
            <span className="sr-only">Your Phone</span>
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone"
              autoComplete="tel"
              className="flex-1 min-w-px bg-transparent border-0 outline-none font-sans font-normal text-[14px] text-[#333] placeholder:text-[#a0a7b8]"
            />
          </label>
          <label className="bg-[#f6f4f1] flex flex-[1_0_0] h-full items-center min-w-px overflow-clip px-[24px] rounded-[16px]">
            <span className="sr-only">Your Email</span>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              autoComplete="email"
              required
              className="flex-1 min-w-px bg-transparent border-0 outline-none font-sans font-normal text-[14px] text-[#333] placeholder:text-[#a0a7b8]"
            />
          </label>
          <button
            type="submit"
            className="bg-gradient-to-r flex from-[#c635ff] h-[58px] items-center justify-center px-[32px] rounded-[100px] shrink-0 to-[#0095df] cursor-pointer transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
          >
            <span className="font-sans font-semibold leading-[1.6] text-[16px] text-center text-white whitespace-nowrap">
              Subscribe
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
