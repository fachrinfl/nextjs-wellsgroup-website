import type { Metadata } from "next";
import { headers } from "next/headers";
import { Inter, Manrope } from "next/font/google";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://wellsgroup.io",
  ),
  title: {
    default: "WellsGroup — Building Technology That Operates",
    template: "%s · WellsGroup",
  },
  description:
    "WellsGroup engineers the structural integrity of your business — building and operating unified digital infrastructure that survives production pressure and thrives under growth.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Locale resolved by middleware (x-locale header). Falls back to default for
  // request paths the matcher skipped (assets, API, etc.).
  const h = await headers();
  const headerLocale = h.get("x-locale") ?? DEFAULT_LOCALE;
  const locale = isLocale(headerLocale) ? headerLocale : DEFAULT_LOCALE;

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0f0f0f] text-white font-sans">
        {children}
      </body>
    </html>
  );
}
