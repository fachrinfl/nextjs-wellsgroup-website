/**
 * Maps Strapi dynamic-zone components to React components by `__component` key.
 *
 * Strapi may add new section types over time — the renderer logs unknown types
 * but doesn't crash. Add a case here when wiring a new component schema.
 */

import Link from "next/link";
import type { Section } from "@/lib/cms-types";
import { StrapiImage } from "@/components/ui/StrapiImage";
import { RichText } from "./RichText";

export function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => {
        const key = `${section.__component}-${section.id}`;

        if (section.__component === "sections.hero") {
          return (
            <section key={key} className="relative w-full py-24 px-6 text-center">
              {section.background ? (
                <StrapiImage
                  media={section.background}
                  alt={section.title}
                  fill
                  className="object-cover -z-10 opacity-40"
                  priority
                />
              ) : null}
              {section.eyebrow ? (
                <p className="text-sm uppercase tracking-widest text-white/60">
                  {section.eyebrow}
                </p>
              ) : null}
              <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-4xl mx-auto">
                {section.title}
              </h1>
              {section.subtitle ? (
                <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto">
                  {section.subtitle}
                </p>
              ) : null}
              {section.ctaLabel && section.ctaHref ? (
                <Link
                  href={section.ctaHref}
                  className="mt-8 inline-flex px-6 py-3 rounded-full bg-white text-black font-semibold"
                >
                  {section.ctaLabel}
                </Link>
              ) : null}
            </section>
          );
        }

        if (section.__component === "sections.rich-block") {
          const flip = section.imagePosition === "left";
          return (
            <section
              key={key}
              className={`w-full py-16 px-6 grid gap-10 max-w-6xl mx-auto md:grid-cols-2 ${
                flip ? "md:[&>*:first-child]:order-last" : ""
              }`}
            >
              {section.image ? (
                <StrapiImage
                  media={section.image}
                  alt={section.title}
                  className="rounded-2xl w-full h-auto"
                />
              ) : null}
              <div className="prose prose-invert max-w-none">
                {section.eyebrow ? (
                  <p className="text-sm uppercase tracking-widest text-white/60">
                    {section.eyebrow}
                  </p>
                ) : null}
                <h2 className="text-3xl md:text-4xl font-bold">{section.title}</h2>
                <RichText blocks={section.body} />
              </div>
            </section>
          );
        }

        if (section.__component === "sections.cta-banner") {
          return (
            <section
              key={key}
              className="w-full py-16 px-6 text-center bg-white/5"
            >
              <h2 className="text-3xl md:text-4xl font-bold">{section.title}</h2>
              {section.description ? (
                <p className="mt-4 text-white/70 max-w-2xl mx-auto">
                  {section.description}
                </p>
              ) : null}
              <Link
                href={section.ctaHref}
                className="mt-8 inline-flex px-6 py-3 rounded-full bg-white text-black font-semibold"
              >
                {section.ctaLabel}
              </Link>
            </section>
          );
        }

        return null;
      })}
    </>
  );
}
