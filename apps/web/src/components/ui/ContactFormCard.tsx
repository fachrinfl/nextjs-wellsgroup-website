"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { figmaAssets } from "@/lib/figma-assets";

/**
 * Contact Form Card — frosted glass card rendered inside every hero
 * (service pages, about pages, home page, and the Contact Us page) on
 * the right side of the two-column hero row.
 *
 * Pattern (Figma node 865:30447):
 *  - Heading "Ready to Scale Your Business?" (20/28 Manrope ExtraBold
 *    white) + tertiary subtitle "Share your goals and let's build the
 *    right solution."
 *  - 6 fields: Name, Company, [Email Address | Phone Number] 2-col
 *    grid, "Where Did You Hear About WellsGroup?" select, "Services
 *    You are Interested In" select, "How Can We Help?" textarea.
 *  - Privacy/Terms agreement checkbox (required).
 *  - Black submit pill with magenta border + gradient text — full
 *    width, label "Get My Free Proposal".
 *
 * Sizes itself via `flex-1 min-w-px` so it can be dropped directly
 * into a `flex` row alongside a fixed-width left column without an
 * extra wrapper.
 */

type Option = { value: string; label: string };

const HEAR_ABOUT_OPTIONS: Option[] = [
  { value: "google", label: "Google" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "referral", label: "Referral" },
  { value: "social-media", label: "Social Media" },
  { value: "other", label: "Other" },
];

const SERVICE_OPTIONS: Option[] = [
  { value: "software-development", label: "Software Development" },
  { value: "digital-infrastructure", label: "Digital Infrastructure" },
  { value: "tech-consulting", label: "Tech Consulting" },
  { value: "other", label: "Other" },
];

const fieldClass =
  "bg-[#f6f4f1] flex h-[44px] items-center gap-[8px] px-[16px] py-[12px] rounded-[16px] w-full overflow-clip";

const inputBaseClass =
  "flex-1 min-w-px bg-transparent border-0 outline-none font-sans font-normal leading-[1.6] text-[14px] text-[#333] placeholder:text-[#a0a7b8]";

function TextInput({
  name,
  type = "text",
  placeholder,
  autoComplete,
}: {
  name: string;
  type?: "text" | "email" | "tel";
  placeholder: string;
  autoComplete?: string;
}) {
  return (
    <label className={fieldClass}>
      <span className="sr-only">{placeholder}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputBaseClass}
      />
    </label>
  );
}

function SelectField({
  name,
  placeholder,
  options,
}: {
  name: string;
  placeholder: string;
  options: Option[];
}) {
  const [value, setValue] = useState("");
  const isPlaceholder = value === "";
  return (
    <label className={`${fieldClass} relative`}>
      <span className="sr-only">{placeholder}</span>
      <select
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`flex-1 min-w-px bg-transparent border-0 outline-none appearance-none cursor-pointer font-sans font-normal leading-[1.6] text-[14px] ${
          isPlaceholder ? "text-[#a0a7b8]" : "text-[#333]"
        }`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-[#333]">
            {o.label}
          </option>
        ))}
      </select>
      <div className="size-[21px] shrink-0 overflow-clip pointer-events-none">
        <img
          alt=""
          aria-hidden="true"
          className="block size-full"
          src={figmaAssets.imgSvg}
        />
      </div>
    </label>
  );
}

function MessageField({
  name,
  placeholder,
}: {
  name: string;
  placeholder: string;
}) {
  return (
    <label className="bg-[#f6f4f1] flex items-start justify-center overflow-clip pb-[52px] pt-[12px] px-[16px] rounded-[16px] w-full">
      <span className="sr-only">{placeholder}</span>
      <textarea
        name={name}
        placeholder={placeholder}
        rows={1}
        className="flex flex-1 min-w-px bg-transparent border-0 outline-none resize-none font-sans font-normal leading-[1.6] text-[14px] text-[#333] placeholder:text-[#a0a7b8]"
      />
    </label>
  );
}

export function ContactFormCard() {
  return (
    <form
      className="backdrop-blur-[42px] bg-[rgba(51,51,51,0.5)] border border-[rgba(198,198,204,0.1)] flex flex-1 flex-col gap-[24px] items-start min-w-px overflow-clip p-[33px] rounded-[32px] shadow-[0px_24px_48px_0px_rgba(25,28,30,0.06)]"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex flex-col gap-[8px] items-start w-full">
        <h2 className="font-display font-extrabold leading-[28px] text-[20px] text-white">
          Ready to Scale Your Business?
        </h2>
        <p className="font-sans font-normal leading-[1.6] text-[16px] text-[#a0a7b8]">
          {"Share your goals and let's build the right solution."}
        </p>
      </div>

      <div className="flex flex-col gap-[16px] items-start w-full">
        <TextInput name="name" placeholder="Name" autoComplete="name" />
        <TextInput
          name="company"
          placeholder="Company"
          autoComplete="organization"
        />

        <div className="grid grid-cols-2 gap-[16px] w-full">
          <TextInput
            name="email"
            type="email"
            placeholder="Email Address"
            autoComplete="email"
          />
          <TextInput
            name="phone"
            type="tel"
            placeholder="Phone Number"
            autoComplete="tel"
          />
        </div>

        <SelectField
          name="hearAbout"
          placeholder="Where Did You Hear About WellsGroup?"
          options={HEAR_ABOUT_OPTIONS}
        />
        <SelectField
          name="service"
          placeholder="Services You are Interested In"
          options={SERVICE_OPTIONS}
        />

        <MessageField name="message" placeholder="How Can We Help?" />
      </div>

      {/* Privacy / ToS agreement — required for ToS compliance per
          Figma node 865:30527. The "Privacy Policy" and "Terms of
          Service" labels are plain spans here; wire them to real links
          when those pages exist. */}
      <label className="flex gap-[12px] items-start w-full cursor-pointer">
        <input
          type="checkbox"
          name="agree"
          required
          className="mt-[3px] size-[20px] shrink-0 rounded-[4px] bg-white border-0 cursor-pointer accent-[#d735ff]"
        />
        <span className="font-sans font-normal leading-[1.6] text-[12px] text-[#a0a7b8]">
          I agree to WellsGroup processing my information to respond to this
          inquiry, in accordance with the{" "}
          <span className="text-white">Privacy Policy</span> and{" "}
          <span className="text-white">Terms of Service</span>.
        </span>
      </label>

      <button
        type="submit"
        className="bg-[#0f0f0f] border border-[#d735ff] flex flex-col items-center px-[32px] py-[20px] rounded-[100px] w-full cursor-pointer transition-colors hover:bg-[#d735ff]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d735ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#100a08]"
      >
        <span className="bg-gradient-to-r from-[#d735ff] to-[#008adf] bg-clip-text font-sans font-semibold leading-[1.6] text-[16px] text-center text-transparent whitespace-nowrap">
          Get My Free Proposal
        </span>
      </button>
    </form>
  );
}
