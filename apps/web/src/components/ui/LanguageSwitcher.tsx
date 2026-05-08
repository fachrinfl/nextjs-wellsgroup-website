"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOCALES, DEFAULT_LOCALE, LOCALE_LABELS, type Locale } from "@/lib/i18n";
import { icons } from "@/lib/icons";

/**
 * Drop-down language switcher. Matches the TopBar visual (globe icon, label,
 * caret) and shows all available locales as links to the same path under each.
 *
 * Behavior:
 *  - Click trigger toggles dropdown.
 *  - Dropdown closes on outside click.
 *  - Each link uses hreflang for SEO.
 *  - Default locale renders as a bare path (no `/en/` prefix).
 */
export function LanguageSwitcher() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  const inLocale =
    first && (LOCALES as readonly string[]).includes(first) ? (first as Locale) : null;

  const restPath = inLocale ? "/" + segments.slice(1).join("/") : pathname;
  const currentLocale: Locale = inLocale ?? DEFAULT_LOCALE;

  const labelFor = (loc: Locale) => loc.toUpperCase();
  const hrefFor = (loc: Locale) =>
    loc === DEFAULT_LOCALE ? restPath || "/" : `/${loc}${restPath === "/" ? "" : restPath}`;

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${LOCALE_LABELS[currentLocale]}`}
        className="flex gap-[4px] items-center shrink-0 cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icons.language}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="size-4 shrink-0"
        />
        <span className="font-sans font-normal leading-[20px] text-[14px] text-[#a0a7b8] whitespace-nowrap">
          {labelFor(currentLocale)}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icons.arrowDown}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-2 min-w-[160px] rounded-md bg-[#100a08] border border-white/10 py-1 z-50 shadow-lg"
        >
          {LOCALES.map((loc) => {
            const active = loc === currentLocale;
            return (
              <li key={loc} role="option" aria-selected={active}>
                <Link
                  href={hrefFor(loc)}
                  hrefLang={loc}
                  className={`block px-3 py-2 text-[14px] ${
                    active
                      ? "text-white bg-white/5"
                      : "text-[#a0a7b8] hover:text-white hover:bg-white/5"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {LOCALE_LABELS[loc]}{" "}
                  <span className="text-white/40">({loc.toUpperCase()})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
