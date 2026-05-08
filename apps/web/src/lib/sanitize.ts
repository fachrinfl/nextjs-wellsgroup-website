/**
 * HTML sanitization for rich-text fields rendered via dangerouslySetInnerHTML.
 *
 * Strapi 5's `blocks` field returns structured JSON, NOT HTML — most rich-text
 * rendering should walk the block tree (see components/cms/RichText.tsx) and never
 * touch HTML strings. Use this helper only for fields that explicitly accept HTML
 * (e.g. legacy `richtext` fields, or markdown rendered to HTML).
 *
 * isomorphic-dompurify works in both Node and the browser via JSDOM.
 */

import DOMPurify from "isomorphic-dompurify";

const SAFE_CONFIG = {
  USE_PROFILES: { html: true },
  FORBID_TAGS: ["script", "iframe", "object", "embed", "style", "form", "input", "button"],
  FORBID_ATTR: [
    "onerror",
    "onload",
    "onclick",
    "onmouseover",
    "onfocus",
    "onblur",
    "formaction",
    "srcdoc",
  ],
  ALLOW_DATA_ATTR: false,
};

export function sanitizeHtml(html: string | null | undefined): string {
  if (!html) return "";
  return DOMPurify.sanitize(html, SAFE_CONFIG) as unknown as string;
}
