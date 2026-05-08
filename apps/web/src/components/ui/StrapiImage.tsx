/**
 * Renders a Strapi media field via next/image with required alt text.
 *
 * Accepts either the Strapi v5 flat shape ({ url, alternativeText, ... })
 * or the v4-style { data: { attributes: { ... } } } envelope — useful while
 * the codebase is settling on which API response shape we use.
 *
 * `alt` is required; if the CMS field has no alt text, callers must provide a
 * fallback explicitly so we never ship empty alt by accident (a11y).
 */

import Image from "next/image";
import type { StrapiMedia } from "@/lib/cms-types";
import { strapiMediaUrl } from "@/lib/strapi";

type Envelope = { data?: { attributes: StrapiMedia } | null };

function isEnvelope(m: StrapiMedia | Envelope): m is Envelope {
  return "data" in m && !("url" in m);
}

function unwrap(media: StrapiMedia | Envelope | null | undefined): StrapiMedia | null {
  if (!media) return null;
  if (isEnvelope(media)) return media.data?.attributes ?? null;
  return media;
}

export function StrapiImage({
  media,
  alt,
  className,
  priority,
  sizes,
  fill,
}: {
  media: StrapiMedia | Envelope | null | undefined;
  alt: string; // required — fallback if CMS field is empty
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
}) {
  const m = unwrap(media);
  if (!m?.url) return null;
  const src = strapiMediaUrl(m.url) ?? m.url;
  const resolvedAlt = m.alternativeText?.trim() || alt;

  if (fill) {
    return (
      <Image
        src={src}
        alt={resolvedAlt}
        fill
        sizes={sizes ?? "100vw"}
        className={className}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={resolvedAlt}
      width={m.width}
      height={m.height}
      sizes={sizes}
      className={className}
      priority={priority}
    />
  );
}
