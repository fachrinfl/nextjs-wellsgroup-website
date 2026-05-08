/**
 * OpenAI EN→RU translator for Strapi content.
 *
 * Public surface:
 *   translateText(strapi, text, locale)
 *     — single string, OpenAI gpt-4o-mini, returns original on any failure.
 *
 *   translateEntry(strapi, data, contentTypeUid, locale)
 *     — walks an entry against its content-type schema. At the TOP level only
 *       attributes marked `localized: true` are translated; non-localized
 *       scalars pass through unchanged (Strapi will sync the rest from the
 *       existing document when create() is called with a shared documentId).
 *       Recurses into components and dynamic zones; inside a component all
 *       string-shaped fields translate (a localized component is wholly
 *       per-locale, no nested localized flag exists).
 *
 *       Strips Strapi-managed metadata fields (id, documentId, createdAt, …)
 *       so write payloads don't accidentally try to reuse component rows
 *       across locales. Relation populates are normalized to id arrays.
 *
 *   translateBlocks(strapi, blocks, locale)
 *     — translates leaf `text` nodes inside the Strapi 5 blocks-editor JSON
 *       tree, leaves URLs / link metadata / images alone.
 *
 * Behaviour:
 *   - OPENAI_API_KEY unset → input passes through unchanged (warn once-per-call).
 *   - OpenAI 429 / network error → input passes through unchanged (error log).
 *   - text exceeds MAX_INPUT_CHARS → input passes through unchanged (warn).
 *   - Never throws — translation MUST NOT block content saves.
 */

import OpenAI from 'openai';
import type { Core } from '@strapi/strapi';

const SYSTEM_PROMPT_BY_LOCALE: Record<string, string> = {
  ru:
    'You are a professional translator. Translate the following English marketing copy to Russian. ' +
    'Preserve formatting, line breaks, brand names, product names, URLs, email addresses, and ' +
    'placeholder tokens (e.g. {name}, %s, ${var}). Do not add explanations — return only the translated text.',
};

// 8 KB ≈ 2k tokens. Anything longer is almost certainly user-pasted runaway content
// rather than marketing copy — pass through to avoid surprise OpenAI bills.
const MAX_INPUT_CHARS = 8_000;

// Strapi-managed metadata fields. Stripped from any data payload we hand back
// to documents.create() so component rows aren't accidentally shared across
// locales and write timestamps stay authoritative.
const META_FIELDS = new Set([
  'id',
  'documentId',
  'createdAt',
  'updatedAt',
  'publishedAt',
  'createdBy',
  'updatedBy',
  'locale',
  'localizations',
]);

// Strapi attribute types whose stored value is a single scalar string.
const TRANSLATABLE_SCALAR_TYPES = new Set(['string', 'text', 'richtext']);

// All scalar-storage attribute types — used to decide whether a non-localized
// top-level attribute is safe to pass through unchanged. Components / relations
// / dynamic zones get omitted instead (Strapi syncs them from the existing doc).
const SCALAR_TYPES = new Set([
  'string',
  'text',
  'richtext',
  'uid',
  'integer',
  'float',
  'decimal',
  'biginteger',
  'boolean',
  'date',
  'datetime',
  'time',
  'timestamp',
  'email',
  'enumeration',
  'json',
  'password',
  'blocks',
]);

let _client: OpenAI | null = null;
function client(): OpenAI | null {
  if (_client) return _client;
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  _client = new OpenAI({ apiKey: key });
  return _client;
}

// --------------------------------------------------------------------------
// Single-string translator
// --------------------------------------------------------------------------
export async function translateText(
  strapi: Core.Strapi,
  text: string,
  targetLocale: string,
): Promise<string> {
  if (!text || !text.trim()) return text;
  if (text.length > MAX_INPUT_CHARS) {
    strapi.log.warn(
      `[translate] input ${text.length} chars > ${MAX_INPUT_CHARS} cap — passing through`,
    );
    return text;
  }
  const c = client();
  if (!c) {
    strapi.log.warn('[translate] OPENAI_API_KEY not set — passing through EN text');
    return text;
  }
  const system = SYSTEM_PROMPT_BY_LOCALE[targetLocale];
  if (!system) {
    strapi.log.warn(`[translate] no system prompt for locale "${targetLocale}" — passing through`);
    return text;
  }

  try {
    const res = await c.chat.completions.create({
      model: process.env.OPENAI_TRANSLATE_MODEL || 'gpt-4o-mini',
      temperature: 0.2,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: text },
      ],
    });
    return res.choices[0]?.message?.content?.trim() || text;
  } catch (err) {
    strapi.log.error(`[translate] OpenAI call failed: ${(err as Error).message}`);
    return text;
  }
}

// --------------------------------------------------------------------------
// Strapi 5 blocks-editor JSON walker
// --------------------------------------------------------------------------
export async function translateBlocks(
  strapi: Core.Strapi,
  nodes: unknown,
  targetLocale: string,
): Promise<unknown> {
  if (Array.isArray(nodes)) {
    const out = [];
    for (const n of nodes) out.push(await translateBlocks(strapi, n, targetLocale));
    return out;
  }
  if (nodes && typeof nodes === 'object') {
    const node = nodes as Record<string, unknown>;
    // Leaf text node: { type: 'text', text: '...', bold?, italic?, ... }
    if (typeof node.text === 'string') {
      return { ...node, text: await translateText(strapi, node.text, targetLocale) };
    }
    // Container node: paragraph, heading, list, list-item, link, quote, code, image
    if (Array.isArray(node.children)) {
      return {
        ...node,
        children: await translateBlocks(strapi, node.children, targetLocale),
      };
    }
  }
  return nodes;
}

// --------------------------------------------------------------------------
// Schema-driven entry / component walker
// --------------------------------------------------------------------------
type AttrSchema = {
  type: string;
  component?: string;
  components?: string[];
  repeatable?: boolean;
  relation?: string;
  target?: string;
  pluginOptions?: { i18n?: { localized?: boolean } };
};

type SchemaLike = { attributes: Record<string, AttrSchema> };

function getComponentSchema(strapi: Core.Strapi, componentUid: string): SchemaLike | undefined {
  const reg = (strapi as unknown as { components: Record<string, SchemaLike> }).components;
  return reg?.[componentUid];
}

function getContentTypeSchema(strapi: Core.Strapi, ctUid: string): SchemaLike {
  return strapi.contentType(ctUid as never) as unknown as SchemaLike;
}

// Translate a single attribute value against its schema, recursing where
// needed. Used by both entry-level and component-level walkers.
async function translateAttribute(
  strapi: Core.Strapi,
  val: unknown,
  attr: AttrSchema,
  targetLocale: string,
): Promise<unknown> {
  if (val === null || val === undefined) return val;

  if (TRANSLATABLE_SCALAR_TYPES.has(attr.type)) {
    return typeof val === 'string' ? await translateText(strapi, val, targetLocale) : val;
  }

  if (attr.type === 'blocks') {
    return translateBlocks(strapi, val, targetLocale);
  }

  if (attr.type === 'component') {
    if (attr.repeatable && Array.isArray(val)) {
      const out = [];
      for (const item of val) {
        out.push(
          await translateComponent(
            strapi,
            item as Record<string, unknown>,
            attr.component!,
            targetLocale,
          ),
        );
      }
      return out;
    }
    if (!attr.repeatable && typeof val === 'object') {
      return translateComponent(
        strapi,
        val as Record<string, unknown>,
        attr.component!,
        targetLocale,
      );
    }
    return val;
  }

  if (attr.type === 'dynamiczone' && Array.isArray(val)) {
    const out = [];
    for (const item of val) {
      const componentUid = (item as Record<string, unknown>).__component as string | undefined;
      if (!componentUid) {
        out.push(item);
        continue;
      }
      const translated = await translateComponent(
        strapi,
        item as Record<string, unknown>,
        componentUid,
        targetLocale,
      );
      out.push({ ...translated, __component: componentUid });
    }
    return out;
  }

  if (attr.type === 'relation') {
    // Normalize populated relation data to id refs so Strapi connects rather
    // than tries to upsert the related entries via this write.
    if (Array.isArray(val)) {
      return val
        .map((r) => {
          if (r === null || r === undefined) return null;
          if (typeof r === 'object') {
            const o = r as { id?: number | string; documentId?: string };
            return o.documentId ?? o.id ?? null;
          }
          return r;
        })
        .filter((r) => r !== null);
    }
    if (typeof val === 'object') {
      const o = val as { id?: number | string; documentId?: string };
      return o.documentId ?? o.id ?? null;
    }
    return val;
  }

  // media, boolean, integer, decimal, datetime, date, time, json,
  // enumeration, uid, password, etc. — pass through unchanged.
  return val;
}

// Translate one component instance. Components don't have their own localized
// flag — if their parent attribute is per-locale, the whole component is.
async function translateComponent(
  strapi: Core.Strapi,
  value: Record<string, unknown>,
  componentUid: string,
  targetLocale: string,
): Promise<Record<string, unknown>> {
  const schema = getComponentSchema(strapi, componentUid);
  if (!schema) return value;

  const out: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value)) {
    if (META_FIELDS.has(key)) continue;
    if (key === '__component') {
      out[key] = val;
      continue;
    }
    const attr = schema.attributes[key];
    if (!attr) continue;
    out[key] = await translateAttribute(strapi, val, attr, targetLocale);
  }
  return out;
}

// Translate a top-level entry against its content-type schema. Localized
// attributes are deep-translated; non-localized scalars pass through;
// non-localized components/relations are omitted (Strapi syncs them).
export async function translateEntry(
  strapi: Core.Strapi,
  data: Record<string, unknown>,
  contentTypeUid: string,
  targetLocale: string,
): Promise<Record<string, unknown>> {
  const schema = getContentTypeSchema(strapi, contentTypeUid);
  const out: Record<string, unknown> = {};

  for (const [key, val] of Object.entries(data)) {
    if (META_FIELDS.has(key)) continue;
    const attr = schema.attributes[key];
    if (!attr) continue;

    const isLocalized = !!attr.pluginOptions?.i18n?.localized;

    if (isLocalized) {
      out[key] = await translateAttribute(strapi, val, attr, targetLocale);
      continue;
    }

    // Non-localized: pass through scalars (slug, order, booleans, …) so required
    // fields don't get dropped; omit components/relations/media so we don't
    // collide with Strapi's cross-locale sync of those.
    if (SCALAR_TYPES.has(attr.type)) {
      out[key] = val;
    }
  }

  return out;
}

// --------------------------------------------------------------------------
// Back-compat alias. Old call sites used:
//     translateObject(data, schema, targetLocale)
// Now they should use translateEntry(strapi, data, contentTypeUid, locale).
// We keep the export name so a missed call site fails at the type check.
// --------------------------------------------------------------------------
export { translateEntry as translateObject };
