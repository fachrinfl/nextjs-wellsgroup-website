import type { Core } from '@strapi/strapi';
import { translateEntry } from './services/translate';
import { runSeed } from './seed';

const SOURCE_LOCALE = 'en';
const TARGET_LOCALES = ['ru'];

/**
 * Auto-translate lifecycle.
 *
 * When an entry is *published* in the source locale (EN), we propagate to each
 * target locale:
 *   - if no entry exists for that locale → create a DRAFT translation
 *   - if a DRAFT exists → re-translate and update it (admin's in-progress copy
 *     is overwritten — they haven't approved it yet, so this is intentional)
 *   - if a PUBLISHED entry exists → leave it alone (admin owns it now;
 *     forcibly retranslating would clobber human edits)
 *
 * The translation pass is schema-driven (see services/translate.ts):
 * dynamic-zone components, nested components, and Strapi-blocks rich text are
 * all walked recursively. Nested-component IDs are stripped on write so we
 * don't accidentally share component rows across locales.
 *
 * Failures are logged and swallowed — translation MUST NOT block content
 * saves. Triggered on: lifecycle `afterCreate` and `afterUpdate` for any
 * `api::*` content-type that has i18n enabled.
 */

type StrapiDocs = {
  findOne: (q: unknown) => Promise<Record<string, unknown> | null>;
  create: (q: unknown) => Promise<{ documentId: string }>;
  update: (q: unknown) => Promise<{ documentId: string }>;
};

function docs(strapi: Core.Strapi, uid: string): StrapiDocs {
  return strapi.documents(uid as never) as unknown as StrapiDocs;
}

function shouldHandle(uid: string, strapi: Core.Strapi): boolean {
  if (!uid.startsWith('api::')) return false;
  type AnyCT = { pluginOptions?: { i18n?: { localized?: boolean } } };
  const ct = strapi.contentType(uid as never) as unknown as AnyCT | undefined;
  return Boolean(ct?.pluginOptions?.i18n?.localized);
}

/**
 * Build a deep-populate object covering every component / dynamic-zone /
 * relation / media on a content type, so the source entry we read back has
 * all the nested data the translator needs to walk.
 */
function buildDeepPopulate(strapi: Core.Strapi, ctUid: string): Record<string, unknown> {
  type AnyAttr = { type: string };
  const ct = strapi.contentType(ctUid as never) as unknown as {
    attributes: Record<string, AnyAttr>;
  };
  const populate: Record<string, unknown> = {};
  for (const [key, attr] of Object.entries(ct.attributes)) {
    if (
      attr.type === 'component' ||
      attr.type === 'dynamiczone' ||
      attr.type === 'media' ||
      attr.type === 'relation'
    ) {
      populate[key] = { populate: '*' };
    }
  }
  return populate;
}

async function ensureLocalizedDrafts(
  strapi: Core.Strapi,
  uid: string,
  entry: { id: number | string; documentId?: string; locale?: string; publishedAt?: string | null },
) {
  if (!entry?.locale || entry.locale !== SOURCE_LOCALE) return;
  if (!entry.publishedAt) return; // only translate when EN is published
  if (!entry.documentId) return;

  const ctDocs = docs(strapi, uid);
  const populate = buildDeepPopulate(strapi, uid);

  for (const target of TARGET_LOCALES) {
    try {
      // If an admin-published RU exists, hands off — they own it now.
      const published = await ctDocs.findOne({
        documentId: entry.documentId,
        locale: target,
        status: 'published',
      });
      if (published) {
        strapi.log.info(
          `[translate] ${uid} (${entry.documentId}) → ${target}: published copy exists, skipping`,
        );
        continue;
      }

      // Read the EN source with all nested data populated.
      const fresh = await ctDocs.findOne({
        documentId: entry.documentId,
        locale: SOURCE_LOCALE,
        populate,
      });
      if (!fresh) continue;

      const translated = await translateEntry(strapi, fresh, uid, target);

      // If a draft RU exists, replace its data; else create one.
      const draft = await ctDocs.findOne({
        documentId: entry.documentId,
        locale: target,
        status: 'draft',
      });

      if (draft) {
        await ctDocs.update({
          documentId: entry.documentId,
          locale: target,
          data: translated,
        });
        strapi.log.info(`[translate] ${uid} (${entry.documentId}) → ${target}: draft updated`);
      } else {
        await ctDocs.create({
          data: translated,
          locale: target,
          status: 'draft',
          documentId: entry.documentId,
        });
        strapi.log.info(`[translate] ${uid} (${entry.documentId}) → ${target}: draft created`);
      }
    } catch (err) {
      strapi.log.error(
        `[translate] failed for ${uid} (${entry.documentId}) → ${target}: ${(err as Error).message}`,
      );
    }
  }
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.db.lifecycles.subscribe({
      models: ['*'],
      async afterCreate(event) {
        if (!shouldHandle(event.model.uid, strapi)) return;
        await ensureLocalizedDrafts(strapi, event.model.uid, event.result as never);
      },
      async afterUpdate(event) {
        if (!shouldHandle(event.model.uid, strapi)) return;
        await ensureLocalizedDrafts(strapi, event.model.uid, event.result as never);
      },
    });
  },

  /**
   * Bootstrap: pin the Public role to read-only access on the marketing API.
   *
   * Out of the box Strapi grants the Public role *no* permissions, but the
   * admin UI tempts developers to tick "find / findOne" on every new content
   * type and forget to limit it. We pin the Public-role grants here so the
   * source of truth is code, not the database.
   *
   * Public can: find/findOne on the six public-readable types below.
   * Public cannot: any write action, any other content type, any plugin
   * (uploads, users-permissions, content-manager, etc.).
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const PUBLIC_ALLOWED: { action: string }[] = [
      { action: 'api::page.page.find' },
      { action: 'api::page.page.findOne' },
      { action: 'api::service.service.find' },
      { action: 'api::service.service.findOne' },
      { action: 'api::faq.faq.find' },
      { action: 'api::faq.faq.findOne' },
      { action: 'api::partner.partner.find' },
      { action: 'api::partner.partner.findOne' },
      { action: 'api::site-setting.site-setting.find' },
      { action: 'api::main-navigation.main-navigation.find' },
    ];

    try {
      const publicRole = await strapi
        .query('plugin::users-permissions.role')
        .findOne({ where: { type: 'public' } });

      if (!publicRole) {
        strapi.log.warn('[bootstrap] no public role found — skipping role hardening');
        return;
      }

      await strapi
        .query('plugin::users-permissions.permission')
        .deleteMany({ where: { role: publicRole.id } });

      for (const p of PUBLIC_ALLOWED) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { ...p, role: publicRole.id },
        });
      }

      strapi.log.info(
        `[bootstrap] public role pinned to ${PUBLIC_ALLOWED.length} read-only actions`,
      );
    } catch (err) {
      strapi.log.error(`[bootstrap] role hardening failed: ${(err as Error).message}`);
    }

    // First-run content seed — each seeder is idempotent, no-op when its
    // table already has entries.
    try {
      await runSeed(strapi);
    } catch (err) {
      strapi.log.error(`[bootstrap] seed failed: ${(err as Error).message}`);
    }
  },
};
