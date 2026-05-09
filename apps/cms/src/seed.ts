import path from 'node:path';
import fs from 'node:fs';
import type { Core } from '@strapi/strapi';
import { translateEntry } from './services/translate';

/**
 * First-run content seed.
 *
 * Steps (each idempotent):
 *   1. seedAssets — uploads files in `apps/web/public/{icons,images,videos}/`
 *      through Strapi's upload service so they land in MinIO with proper File
 *      metadata. Returns a map of `key → file id` used by the rest of the seed
 *      to reference media (partner logos, hero videos, CEO portrait).
 *   2. seedPartners — partner records, now publishable because logos exist.
 *   3. seedSiteSettings, seedNavigation — single types.
 *   4. seedHomePage / about pages, seedServices, seedFaqs — content with
 *      heroes / media-text fields populated against the asset map.
 *
 * Localized types are created EN-published + RU-draft. Translation is done
 * inline against the live schema (translateEntry recurses into components /
 * dynamic zones / blocks). Admin still has to publish RU manually per the
 * spec acceptance requirement.
 */

// --------------------------------------------------------------------------
// Asset manifest — files we expect to find in apps/web/public/.
// Keys are referenced from seed data via assetId(map, key).
// --------------------------------------------------------------------------

// Resolved against `apps/cms` (Strapi's process.cwd()), reaching `apps/web/public`.
// Using cwd rather than __dirname keeps this stable whether we're running ts-node
// in dev or the compiled dist/ output.
const PUBLIC_DIR = path.resolve(process.cwd(), '..', 'web', 'public');

type AssetSpec = { key: string; file: string; alt: string };

const ASSETS: AssetSpec[] = [
  // Partner logos
  { key: 'partner.aws',     file: 'icons/aws-logo.png',                      alt: 'AWS' },
  { key: 'partner.openai',  file: 'icons/ph-open-ai-logo-light.png',         alt: 'OpenAI' },
  { key: 'partner.shopify', file: 'icons/partner-logo-shopify-colour-1.png', alt: 'Shopify' },
  { key: 'partner.meta',    file: 'icons/meta-business-partner.png',         alt: 'Meta Business Partner' },

  // Hero backgrounds (one mp4 per route — the Hero schema now allows images + videos)
  { key: 'hero.home',                  file: 'videos/hero-bg.mp4',                  alt: 'Home hero background' },
  { key: 'hero.who-we-are',            file: 'videos/who-we-are-bg.mp4',            alt: 'Who we are hero background' },
  { key: 'hero.what-we-build',         file: 'videos/what-we-build-bg.mp4',         alt: 'What we build hero background' },
  { key: 'hero.how-we-operate',        file: 'videos/how-we-operate-bg.mp4',        alt: 'How we operate hero background' },
  { key: 'hero.industries-we-support', file: 'videos/cross-industry-bg.mp4',        alt: 'Industries hero background' },
  { key: 'hero.web-design',            file: 'videos/web-design-foundations.mp4',   alt: 'Web Design hero background' },
  { key: 'hero.digital-marketing',     file: 'videos/why-digital-marketing.mp4',    alt: 'Digital Marketing hero background' },

  // CEO portrait used by the home media-text "From the CEO" block
  { key: 'media-text.ceo', file: 'images/ceo-portrait.png', alt: 'WellsGroup CEO portrait' },
];

type AssetMap = Map<string, number>;

function mimeFromExt(name: string): string {
  const ext = path.extname(name).toLowerCase();
  const map: Record<string, string> = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
  };
  return map[ext] || 'application/octet-stream';
}

async function ensureAsset(
  strapi: Core.Strapi,
  spec: AssetSpec,
): Promise<{ id: number; documentId: string } | null> {
  const fullPath = path.join(PUBLIC_DIR, spec.file);
  if (!fs.existsSync(fullPath)) {
    strapi.log.warn(`[seed] asset missing: ${spec.file} — skipping`);
    return null;
  }

  const filename = path.basename(spec.file);
  const existing = await strapi.db
    .query('plugin::upload.file')
    .findOne({ where: { name: filename } });
  if (existing) return existing;

  try {
    const result = await (strapi as unknown as {
      plugin: (n: string) => { service: (n: string) => { upload: (q: unknown) => Promise<unknown> } };
    })
      .plugin('upload')
      .service('upload')
      .upload({
        data: { fileInfo: { name: filename, alternativeText: spec.alt } },
        files: {
          filepath: fullPath,
          path: fullPath,
          name: filename,
          originalFilename: filename,
          type: mimeFromExt(filename),
          mimetype: mimeFromExt(filename),
          size: fs.statSync(fullPath).size,
        },
      });
    const file = (Array.isArray(result) ? result[0] : result) as { id: number; documentId: string };
    strapi.log.info(`[seed] asset uploaded: ${spec.file} (id=${file.id})`);
    return file;
  } catch (err) {
    strapi.log.error(`[seed] asset upload failed: ${spec.file}: ${(err as Error).message}`);
    return null;
  }
}

async function seedAssets(strapi: Core.Strapi): Promise<AssetMap> {
  const ids: AssetMap = new Map();
  for (const spec of ASSETS) {
    const file = await ensureAsset(strapi, spec);
    if (file) ids.set(spec.key, file.id);
  }
  strapi.log.info(`[seed] assets: ${ids.size}/${ASSETS.length} present in MinIO + Files table`);
  return ids;
}

// Helper for "the asset id for this key, or undefined if upload failed".
function aid(assets: AssetMap, key: string): number | undefined {
  return assets.get(key);
}

// --------------------------------------------------------------------------
// Documents API helpers
// --------------------------------------------------------------------------
type DocsApi = {
  count: (q?: unknown) => Promise<number>;
  create: (q: unknown) => Promise<{ documentId: string; id?: number }>;
  findFirst: (q?: unknown) => Promise<{ documentId: string } | null>;
};

function docs(strapi: Core.Strapi, uid: string): DocsApi {
  return strapi.documents(uid as never) as unknown as DocsApi;
}

/** Strapi blocks JSON for a single paragraph of plain text. */
function p(text: string) {
  return { type: 'paragraph', children: [{ type: 'text', text }] };
}
function paragraphs(...texts: string[]) {
  return texts.map(p);
}

/**
 * Create EN entry then translate + create RU draft. Wrapped in try/catch so a
 * single failure doesn't abort the rest of the seed.
 */
async function createEnAndRuDraft(
  strapi: Core.Strapi,
  uid: string,
  data: Record<string, unknown>,
  label: string,
) {
  const api = docs(strapi, uid);
  const en = await api.create({ data, locale: 'en', status: 'published' });
  strapi.log.info(`[seed] ${uid} (${label}): EN published (${en.documentId})`);

  try {
    const ru = await translateEntry(strapi, data, uid, 'ru');
    await api.create({
      data: ru,
      locale: 'ru',
      status: 'draft',
      documentId: en.documentId,
    } as never);
    strapi.log.info(`[seed] ${uid} (${label}): RU draft created`);
  } catch (err) {
    strapi.log.error(`[seed] ${uid} (${label}) RU draft failed: ${(err as Error).message}`);
  }

  return en;
}

// --------------------------------------------------------------------------
// Reusable section fragments
// --------------------------------------------------------------------------

function partnerStatsSection() {
  return {
    __component: 'sections.partner-stats',
    eyebrow: 'Trusted by',
    title: 'Operating partners across continents',
    description:
      'We work alongside engineering, marketing, and operations teams from Series A through public-listed.',
    statValue: '40+',
    statLabel: 'active operating partnerships',
    // partners relation deliberately empty — each Partner entry is referenced
    // from the seeded section by the admin once they've reviewed the partner list.
  };
}

function closingCtaSection() {
  return {
    __component: 'sections.cta-banner',
    title: 'Ready to operate at the next scale?',
    description:
      'We onboard a small number of partners each quarter. Tell us where you want to be in 12 months.',
    ctaLabel: 'Start the conversation',
    ctaHref: '#contact',
  };
}

// --------------------------------------------------------------------------
// Home page
// --------------------------------------------------------------------------
function buildHome(assets: AssetMap) {
  return {
    slug: 'home',
    title: 'WellsGroup — Building Technology That Operates',
    seo: {
      metaTitle: 'WellsGroup — Building Technology That Operates',
      metaDescription:
        'WellsGroup engineers the structural integrity of your business — building and operating unified digital infrastructure that survives production pressure and thrives under growth.',
      keywords: 'digital infrastructure, software engineering, operations, growth',
      noindex: false,
    },
    sections: [
      {
        __component: 'sections.hero',
        eyebrow: 'Built to operate',
        title: 'We engineer the systems your business runs on.',
        subtitle:
          'WellsGroup designs, builds, and operates digital infrastructure that survives real production pressure — not just the demo.',
        ctaLabel: 'Get a proposal',
        ctaHref: '#contact',
        background: aid(assets, 'hero.home'),
      },
      partnerStatsSection(),
      {
        __component: 'sections.feature-grid',
        eyebrow: 'What we operate',
        title: 'Systems we command',
        description:
          'Four capability tracks running on the same operating model — pick one or run them as an integrated stack.',
        columns: '4' as const,
        items: [
          { title: 'Marketing surfaces', description: 'Sites, landing pages, content engines.' },
          { title: 'Product surfaces', description: 'Authenticated customer dashboards and onboarding.' },
          { title: 'Internal tools', description: 'Ops dashboards and back-office automation.' },
          { title: 'Data + AI', description: 'Pipelines, models, and assistants embedded in the workflow.' },
        ],
      },
      {
        __component: 'sections.stats-grid',
        eyebrow: 'Operational excellence',
        title: 'Operating numbers, not vanity metrics',
        description: 'Engagement targets we track weekly across active partner systems.',
        columns: '4' as const,
        items: [
          { value: '99.95%', label: 'platform uptime SLO' },
          { value: '< 1.2s', label: 'p75 LCP across launched sites' },
          { value: '40+', label: 'active partnerships' },
          { value: '2026', label: 'building since 2018' },
        ],
      },
      {
        __component: 'sections.rich-block',
        eyebrow: 'How we work',
        title: 'Ownership over delivery.',
        body: paragraphs(
          'Most agencies hand you code and walk away. We stay accountable for the system after launch — operating it, monitoring it, and improving it as your business grows.',
          'That changes the kind of work we ship: less throwaway demo, more durable infrastructure.',
        ),
        imagePosition: 'right' as const,
      },
      {
        __component: 'sections.media-text',
        eyebrow: 'From the CEO',
        title: 'A note on durability',
        body: paragraphs(
          'WellsGroup exists because most digital builds collapse the moment the agency leaves the room. We thought: if we have to operate it, we will build it differently.',
          'Five years in, that bet is paying off — for us and for the operators we work with.',
        ),
        media: aid(assets, 'media-text.ceo'),
        mediaSide: 'left' as const,
        theme: 'dark' as const,
        cta: { label: 'Read the founding letter', href: '/about/long-term-vision', variant: 'ghost' as const },
      },
      closingCtaSection(),
    ],
  };
}

// --------------------------------------------------------------------------
// About sub-pages
// --------------------------------------------------------------------------
function buildAboutPages(assets: AssetMap) {
  return [
    {
      slug: 'who-we-are',
      title: 'Who We Are — WellsGroup',
      seo: {
        metaTitle: 'Who we are — WellsGroup',
        metaDescription:
          'A team of engineers, designers, and operators who treat your digital infrastructure as if it were our own.',
        keywords: 'about, team, operating model',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'About',
          title: 'Who we are',
          subtitle:
            'We are operators who happen to ship code — not contractors who happen to operate systems.',
          ctaLabel: 'See our work',
          ctaHref: '#case-studies',
          background: aid(assets, 'hero.who-we-are'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.feature-grid',
          eyebrow: 'How we differ',
          title: 'Moving beyond the agency model',
          description: 'Three operating commitments that shape every engagement.',
          columns: '3' as const,
          items: [
            { title: 'Same team end-to-end', description: 'No handoffs from sales to engineers to support — one durable team.' },
            { title: 'Operating SLAs', description: 'We are paid to keep the system running, not to ship a deliverable and disappear.' },
            { title: 'Skin in the outcome', description: 'Compensation is tied to operating metrics, not just hours billed.' },
          ],
        },
        {
          __component: 'sections.media-text',
          eyebrow: 'Story',
          title: 'Where the model came from',
          body: paragraphs(
            'WellsGroup started inside a logistics platform that kept paying agencies to rebuild systems the previous agency had walked away from.',
            'After the fourth rewrite, we stopped hiring agencies and started running the system ourselves. That worked. So we did it for other operators. That is the company.',
          ),
          mediaSide: 'right' as const,
          theme: 'light' as const,
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'what-we-build',
      title: 'What We Build — WellsGroup',
      seo: {
        metaTitle: 'What we build — WellsGroup',
        metaDescription:
          'Seven kinds of digital systems we own end-to-end, from marketing surfaces to operational AI.',
        keywords: 'capabilities, services, systems',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'About',
          title: 'What we build',
          subtitle: 'Seven system types. One operating model.',
          ctaLabel: 'Talk to us',
          ctaHref: '#contact',
          background: aid(assets, 'hero.what-we-build'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.numbered-list',
          eyebrow: 'Capabilities',
          title: 'The systems we own',
          description: 'Each line is a system class we operate to a defined SLA — pick one, or run them as a stack.',
          items: [
            { number: '01', title: 'Marketing surfaces', body: 'Sites, landing pages, conversion engines wired to your analytics stack.' },
            { number: '02', title: 'Product UI', body: 'Authenticated dashboards, onboarding, and customer-facing product surfaces.' },
            { number: '03', title: 'Internal tools', body: 'Ops dashboards, back-office UI, and review queues for your team.' },
            { number: '04', title: 'Data pipelines', body: 'Ingestion, transformation, and reporting tied to operating decisions.' },
            { number: '05', title: 'AI and assistants', body: 'LLM workflows embedded into existing tools, not standalone toys.' },
            { number: '06', title: 'Infrastructure', body: 'Hardened VPS / cloud stacks, deploy automation, observability.' },
            { number: '07', title: 'Integrations', body: 'CRM, payments, ERP, marketing platforms — wired without the duct tape.' },
          ],
          closingBody: paragraphs(
            'We pick the stack against the operating model — not the other way around.',
          ),
          cta: { label: 'See a proposal', href: '#contact', variant: 'primary' as const },
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'our-values',
      title: 'Our Values — WellsGroup',
      seo: {
        metaTitle: 'Our values — WellsGroup',
        metaDescription: 'The operating principles that shape how we engage, build, and stay.',
        keywords: 'values, principles, operating model',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'About',
          title: 'Our values',
          subtitle: 'Three principles that decide what we say yes and no to.',
        },
        partnerStatsSection(),
        {
          __component: 'sections.media-text',
          eyebrow: 'Principle 01',
          title: 'Ownership over delivery',
          body: paragraphs(
            'A delivery is a moment. Ownership is a relationship. We optimise for the latter — even when it costs us.',
          ),
          mediaSide: 'left' as const,
          theme: 'dark' as const,
        },
        {
          __component: 'sections.media-text',
          eyebrow: 'Principle 02',
          title: 'Operating, not consulting',
          body: paragraphs(
            'We do not ship recommendations. We ship systems we have to operate ourselves. That keeps us honest about what is actually maintainable.',
          ),
          mediaSide: 'right' as const,
          theme: 'light' as const,
        },
        {
          __component: 'sections.media-text',
          eyebrow: 'Principle 03',
          title: 'Few partnerships, deep ones',
          body: paragraphs(
            'We onboard three to four operators a quarter. The shape of our calendar enforces the shape of our relationships.',
          ),
          mediaSide: 'left' as const,
          theme: 'dark' as const,
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'how-we-operate',
      title: 'How We Operate — WellsGroup',
      seo: {
        metaTitle: 'How we operate — WellsGroup',
        metaDescription: 'The lifecycle and standards behind every WellsGroup engagement.',
        keywords: 'process, operating framework, standards',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'About',
          title: 'How we operate',
          subtitle: 'A three-phase lifecycle and four operating standards.',
          background: aid(assets, 'hero.how-we-operate'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.numbered-list',
          eyebrow: 'Lifecycle',
          title: 'Three phases. One team.',
          description: 'Every engagement runs through the same shape — only the depth changes.',
          items: [
            { number: '01', title: 'Audit', body: 'Two-week diagnostic on the existing surface, the operating gaps, and the next twelve months of leverage.' },
            { number: '02', title: 'Build', body: 'Same team executes the proposal: design, engineering, and operational instrumentation.' },
            { number: '03', title: 'Operate', body: 'We stay on the system after launch — monitoring, iterating, and reporting against the operating SLAs.' },
          ],
        },
        {
          __component: 'sections.cta-banner',
          title: 'Ready to transform how the system runs?',
          description: 'Book the audit and we will tell you straight what you have.',
          ctaLabel: 'Book the audit',
          ctaHref: '#contact',
        },
        {
          __component: 'sections.numbered-list',
          eyebrow: 'Standards',
          title: 'How we know it is shipping right',
          description: 'Four operating standards every WellsGroup system meets before it touches production.',
          items: [
            { number: '01', title: 'Observability before launch', body: 'Logs, metrics, traces wired before the first production deploy — not after the first incident.' },
            { number: '02', title: 'Reproducible deploys', body: 'Every deploy is scripted, idempotent, and rollback-tested in staging.' },
            { number: '03', title: 'Hardened from day one', body: 'CSP, HSTS, rate limits, audit logs — security is not a phase, it is a default.' },
            { number: '04', title: 'Operating runbook', body: 'Every system ships with the runbook your team will use to operate it.' },
          ],
        },
        {
          __component: 'sections.media-text',
          eyebrow: 'Strategic partnership',
          title: 'Long shape, not project shape',
          body: paragraphs(
            'WellsGroup engagements are scoped in years, not deliverables. The pricing reflects that — predictable monthly retainers tied to operating outcomes.',
          ),
          mediaSide: 'right' as const,
          theme: 'light' as const,
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'industries-we-support',
      title: 'Industries — WellsGroup',
      seo: {
        metaTitle: 'Industries we support — WellsGroup',
        metaDescription: 'The operator profiles WellsGroup is purpose-built for.',
        keywords: 'industries, sectors, operators',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'About',
          title: 'Industries we support',
          subtitle: 'Five sectors where the operating model fits naturally.',
          background: aid(assets, 'hero.industries-we-support'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.rich-block',
          eyebrow: 'Why this list',
          title: 'A unified operating ecosystem',
          body: paragraphs(
            'We deliberately concentrate on a handful of sectors so the playbooks compound. The operating standards transfer; the domain pattern matching gets sharper every engagement.',
          ),
          imagePosition: 'right' as const,
        },
        {
          __component: 'sections.numbered-list',
          eyebrow: 'Sectors',
          title: 'Where we run today',
          items: [
            { number: '01', title: 'Logistics + transport', body: 'Ops dashboards, dispatch tools, customer portals.' },
            { number: '02', title: 'Marketplaces', body: 'Two-sided platforms, supply onboarding, demand acquisition.' },
            { number: '03', title: 'B2B SaaS', body: 'Customer dashboards, billing, internal tooling.' },
            { number: '04', title: 'Education + training', body: 'Course platforms, learner dashboards, content engines.' },
            { number: '05', title: 'Retail + commerce', body: 'Storefronts, fulfilment integrations, lifecycle marketing.' },
          ],
        },
        {
          __component: 'sections.feature-grid',
          eyebrow: 'Capability',
          title: 'Cross-industry fluency',
          description: 'The same operating standards transfer across every sector we run in.',
          columns: '3' as const,
          items: [
            { title: 'Sector-aware design', description: 'We start from the operator playbook, not a template.' },
            { title: 'Reusable building blocks', description: 'Auth, billing, observability — written once, hardened across engagements.' },
            { title: 'Cross-sector benchmarking', description: 'Operating numbers from one sector inform target-setting in another.' },
          ],
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'long-term-vision',
      title: 'Long-Term Vision — WellsGroup',
      seo: {
        metaTitle: 'Long-term vision — WellsGroup',
        metaDescription: 'Where WellsGroup is going over the next decade — and why.',
        keywords: 'vision, strategy, long-term',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'About',
          title: 'Long-term vision',
          subtitle: 'A ten-year arc for what an operating partner becomes.',
        },
        partnerStatsSection(),
        {
          __component: 'sections.media-text',
          eyebrow: 'Vision',
          title: 'Operating, not consulting, at scale',
          body: paragraphs(
            'The next decade of digital work belongs to teams that operate the systems they build. We intend to be the durable choice when that conviction lands.',
            'Concretely: a hundred operating partnerships across five sectors by 2032, each running on the same standards, each with a real SLA.',
          ),
          mediaSide: 'left' as const,
          theme: 'dark' as const,
        },
        {
          __component: 'sections.stats-grid',
          eyebrow: 'Targets',
          title: 'The 2032 picture',
          description: 'Numbers we are running the company toward.',
          columns: '3' as const,
          items: [
            { value: '100', label: 'operating partnerships' },
            { value: '5', label: 'concentrated sectors' },
            { value: '99.95%', label: 'platform uptime across the book' },
          ],
        },
        closingCtaSection(),
      ],
    },
  ];
}

async function seedHomePage(strapi: Core.Strapi, assets: AssetMap) {
  const api = docs(strapi, 'api::page.page');
  if ((await api.count()) > 0) {
    strapi.log.info('[seed] page: skipping — entries exist');
    return;
  }
  await createEnAndRuDraft(strapi, 'api::page.page', buildHome(assets), 'home');
  for (const aboutPage of buildAboutPages(assets)) {
    await createEnAndRuDraft(strapi, 'api::page.page', aboutPage, aboutPage.slug);
  }
}

// --------------------------------------------------------------------------
// Services
// --------------------------------------------------------------------------
function buildServices(assets: AssetMap) {
  return [
    {
      slug: 'web-design-and-development',
      title: 'Web Design & Development',
      summary:
        'High-performance, accessible websites and applications engineered for measurable conversion and long-term operational fitness.',
      order: 10,
      seo: {
        metaTitle: 'Web Design & Development — WellsGroup',
        metaDescription:
          'Design and engineering for production-grade websites and apps. Strong on Core Web Vitals, SEO, and operational handover.',
        keywords: 'web design, web development, next.js, performance',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'Service',
          title: 'Web Design & Development',
          subtitle:
            'We design and ship websites and applications that hold up under real production load and convert under real marketing pressure.',
          ctaLabel: 'Discuss your project',
          ctaHref: '#contact',
          background: aid(assets, 'hero.web-design'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.service-cards',
          eyebrow: 'Approach',
          title: 'How a Web Design engagement runs',
          description: 'Four phases each priced as part of the same operating retainer.',
          columns: '4' as const,
          items: [
            { title: 'Discovery', body: 'Two-week diagnostic on the surface and the operating gaps.' },
            { title: 'Design', body: 'Figma source of truth, accessible by default, tokens mapped to code.' },
            { title: 'Build', body: 'Next.js + headless CMS, observability wired before the first deploy.' },
            { title: 'Operate', body: 'Performance, conversion, and uptime tracked weekly against SLAs.' },
          ],
        },
        {
          __component: 'sections.feature-grid',
          eyebrow: 'What we ship',
          title: 'A delivery surface, not a deck',
          columns: '3' as const,
          items: [
            { title: 'Marketing sites', description: 'Next.js + headless CMS, designed for SEO, speed, and editor agency.' },
            { title: 'Product surfaces', description: 'Customer dashboards, onboarding flows, authenticated product UI.' },
            { title: 'Internal tools', description: 'Ops dashboards and back-office UI for your team.' },
          ],
        },
        {
          __component: 'sections.faq',
          title: 'Frequently asked',
          items: [
            {
              question: 'Do you take ownership of the system after launch?',
              answer: paragraphs(
                'Yes. Every engagement includes an operating phase — we run, monitor, and improve the system after launch under a defined SLA.',
              ),
            },
            {
              question: 'What stack do you build on?',
              answer: paragraphs(
                'Next.js + Strapi + Postgres on a hardened VPS or Cloudflare-fronted stack, by default. We pick the stack against the operating model.',
              ),
            },
            {
              question: 'How long is a typical engagement?',
              answer: paragraphs(
                'Most engagements run twelve months or longer — that is the time horizon for both the build and the operating returns to land.',
              ),
            },
          ],
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'digital-marketing',
      title: 'Digital Marketing',
      summary:
        'Performance-driven digital marketing — paid, organic, and lifecycle — wired into the same operating system as your product.',
      order: 20,
      seo: {
        metaTitle: 'Digital Marketing — WellsGroup',
        metaDescription:
          'Performance marketing, SEO, and lifecycle programs operated alongside your engineering — not as a separate agency layer.',
        keywords: 'digital marketing, performance marketing, seo, paid media',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'Service',
          title: 'Digital Marketing',
          subtitle:
            'Marketing operated as a system: paid acquisition, SEO, and lifecycle programs measured against revenue, not vanity metrics.',
          ctaLabel: 'Talk to us',
          ctaHref: '#contact',
          background: aid(assets, 'hero.digital-marketing'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.service-cards',
          eyebrow: 'Services',
          title: 'What we operate',
          columns: '3' as const,
          items: [
            { title: 'Performance media', body: 'Paid acquisition with clean attribution and weekly operating reviews.' },
            { title: 'SEO + content', body: 'Technical SEO, content production, and authority programs.' },
            { title: 'Lifecycle + retention', body: 'Email, push, and onboarding wired into your data model.' },
            { title: 'Analytics + attribution', body: 'A trustworthy view of where revenue actually comes from.' },
            { title: 'Brand + creative', body: 'Direct-response creative produced inside the operating loop.' },
            { title: 'Growth experimentation', body: 'A weekly testing cadence with documented learnings.' },
          ],
        },
        {
          __component: 'sections.faq',
          title: 'Frequently asked',
          items: [
            {
              question: 'Do you replace our existing agency?',
              answer: paragraphs(
                'Sometimes. More often we sit alongside the existing team and own the operating layer — measurement, attribution, and the weekly running cadence.',
              ),
            },
            {
              question: 'How is this priced?',
              answer: paragraphs(
                'Fixed monthly retainer scoped to operating outcomes — paid against measurable acquisition or retention metrics, not media spend.',
              ),
            },
          ],
        },
        closingCtaSection(),
      ],
    },
  ];
}

/**
 * Build the three sub-services that live under the Digital Marketing parent.
 * Each one gets its own hero, partner band, capability grid, and FAQ — so the
 * frontend can render `/services/digital-marketing/<slug>` from CMS data alone.
 */
function buildDigitalMarketingSubServices(
  assets: AssetMap,
  parent: string,
) {
  return [
    {
      slug: 'strategy-development',
      title: 'Digital Marketing Strategy Development',
      summary:
        'Operating-grade digital marketing strategy: positioning, channel mix, target economics, and the rolling 12-month plan that ties them together.',
      order: 10,
      parent,
      seo: {
        metaTitle: 'Digital Marketing Strategy Development — WellsGroup',
        metaDescription:
          'A 90-day diagnostic + planning engagement that produces the marketing strategy, channel mix, and operating model your team will actually run.',
        keywords: 'digital marketing strategy, marketing planning, channel mix',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'Digital Marketing',
          title: 'Strategy Development',
          subtitle:
            'A 90-day diagnostic and planning engagement that produces the strategy, channel mix, and operating cadence your marketing team will actually run.',
          ctaLabel: 'Book the diagnostic',
          ctaHref: '#contact',
          background: aid(assets, 'hero.digital-marketing'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.feature-grid',
          eyebrow: 'Deliverables',
          title: 'What you get',
          description:
            'Four artifacts your team can operate from on day 91 — not a slide deck nobody opens again.',
          columns: '2' as const,
          items: [
            { title: 'Strategy document', description: 'Positioning, ICP, target unit economics, and where the next dollar of growth comes from.' },
            { title: 'Channel architecture', description: 'Which channels operate today, which to add, and the budget shape across the next four quarters.' },
            { title: 'Tooling stack', description: 'Analytics, attribution, lifecycle, and review cadence wired against your data model.' },
            { title: 'Operating calendar', description: 'A weekly + monthly review rhythm with named owners and clear escalation paths.' },
          ],
        },
        {
          __component: 'sections.faq',
          title: 'Frequently asked',
          items: [
            {
              question: 'How is this different from a one-off strategy deck?',
              answer: paragraphs(
                'We stay on through the first quarter of execution. The plan is only worth what it produces in operating numbers, so we are accountable for both halves.',
              ),
            },
            {
              question: 'Do you require existing in-house marketing?',
              answer: paragraphs(
                'No. We can run the strategy alongside an existing team, alongside an external agency, or as the marketing function itself.',
              ),
            },
          ],
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'franchise',
      title: 'Franchise Digital Marketing',
      summary:
        'Multi-location marketing for franchise networks — brand consistency at the centre, local market nuance at every node.',
      order: 20,
      parent,
      seo: {
        metaTitle: 'Franchise Digital Marketing — WellsGroup',
        metaDescription:
          'A repeatable digital marketing model for franchise systems: shared brand assets, local-market acquisition, and a single operating dashboard across the network.',
        keywords: 'franchise digital marketing, multi-location marketing, franchise growth',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'Digital Marketing',
          title: 'Franchise Marketing',
          subtitle:
            'Brand consistency at HQ, local-market acquisition at every franchisee — operated as one network, not fifty disconnected agencies.',
          ctaLabel: 'Plan a network rollout',
          ctaHref: '#contact',
          background: aid(assets, 'hero.digital-marketing'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.feature-grid',
          eyebrow: 'Capabilities',
          title: 'How a franchise engagement runs',
          description:
            'Three layers operated together — none of them work in isolation.',
          columns: '3' as const,
          items: [
            { title: 'Brand system', description: 'Centralised identity, creative templates, and approval workflows that scale to every franchisee.' },
            { title: 'Local activation', description: 'Geo-targeted paid media, local SEO, and review/reputation programs per location.' },
            { title: 'Network reporting', description: 'A single operating dashboard so HQ sees every franchisee\'s performance against the same standards.' },
          ],
        },
        {
          __component: 'sections.numbered-list',
          eyebrow: 'Rollout',
          title: 'Three phases of franchise marketing',
          items: [
            { number: '01', title: 'Standardise', body: 'Lock down the brand assets, the messaging system, and the local-market playbook before scaling.' },
            { number: '02', title: 'Pilot', body: 'Run the model in 3–5 markets, measure against operating targets, and refine the playbook.' },
            { number: '03', title: 'Scale', body: 'Roll the playbook across the network with operating SLAs and central oversight.' },
          ],
        },
        {
          __component: 'sections.faq',
          title: 'Frequently asked',
          items: [
            {
              question: 'Do franchisees pay separately or is it bundled?',
              answer: paragraphs(
                'Both models work. Most networks run a hybrid — a brand-and-tooling fee paid by HQ, plus a per-location operating fee scoped to local performance.',
              ),
            },
            {
              question: 'Will franchisees still control their local marketing?',
              answer: paragraphs(
                'Yes. The model gives franchisees more leverage at the local level, not less — they get the brand machinery, the templates, and the analytics. They keep judgment over local market choices.',
              ),
            },
          ],
        },
        closingCtaSection(),
      ],
    },
    {
      slug: 'enterprise',
      title: 'Enterprise Digital Marketing',
      summary:
        'Marketing operated for large organisations — multiple stakeholders, compliance constraints, and the operating standards a Fortune-listed brand requires.',
      order: 30,
      parent,
      seo: {
        metaTitle: 'Enterprise Digital Marketing — WellsGroup',
        metaDescription:
          'Digital marketing operated to enterprise standards: governance, compliance, multi-stakeholder review cycles, and the data integrity required at scale.',
        keywords: 'enterprise digital marketing, governance, compliance, scaled marketing',
        noindex: false,
      },
      sections: [
        {
          __component: 'sections.hero',
          eyebrow: 'Digital Marketing',
          title: 'Enterprise Marketing',
          subtitle:
            'For organisations where marketing must navigate compliance, governance, and a dozen stakeholders before anything ships — and still operate to the same revenue numbers.',
          ctaLabel: 'Talk to enterprise',
          ctaHref: '#contact',
          background: aid(assets, 'hero.digital-marketing'),
        },
        partnerStatsSection(),
        {
          __component: 'sections.feature-grid',
          eyebrow: 'Capabilities',
          title: 'What enterprise marketing requires',
          description:
            'Four operating layers — every one of them lacking in most agency engagements at this scale.',
          columns: '2' as const,
          items: [
            { title: 'Governance', description: 'Documented approval workflows, audit trails, and creative-review cycles that survive legal/brand sign-off.' },
            { title: 'Compliance', description: 'Privacy, accessibility, and industry-specific regulatory requirements wired into every campaign template.' },
            { title: 'Data integrity', description: 'A trusted measurement layer across regions and product lines — not a different number per dashboard.' },
            { title: 'Operating SLAs', description: 'Predictable response times, named owners, and incident response when something breaks at scale.' },
          ],
        },
        {
          __component: 'sections.stats-grid',
          eyebrow: 'Operating numbers',
          title: 'What enterprise should expect',
          description:
            'Targets we operate to on enterprise engagements — these are commitments, not aspirations.',
          columns: '3' as const,
          items: [
            { value: '< 24h', label: 'turnaround on creative review cycles' },
            { value: '99.9%', label: 'data-pipeline uptime SLO' },
            { value: '0', label: 'compliance incidents YTD across the book' },
          ],
        },
        {
          __component: 'sections.faq',
          title: 'Frequently asked',
          items: [
            {
              question: 'How do you handle multi-region rollouts?',
              answer: paragraphs(
                'A single operating model with regional execution layers — central strategy and standards, regional teams (yours or ours) for in-market activation. We have run this across APAC, EMEA, and the Americas simultaneously.',
              ),
            },
            {
              question: 'Do you sign enterprise security and compliance agreements?',
              answer: paragraphs(
                'Yes. SOC 2, GDPR DPAs, and similar are part of every enterprise engagement. We will not start work until the right paperwork is in place.',
              ),
            },
          ],
        },
        closingCtaSection(),
      ],
    },
  ];
}

/**
 * Idempotent service create — keys off `slug` so re-running the seed after we
 * add a new entry won't duplicate existing services. Returns the EN entry
 * (with documentId) so callers can use it as a parent reference.
 */
async function ensureService(
  strapi: Core.Strapi,
  data: Record<string, unknown>,
  label: string,
): Promise<{ documentId: string; id?: number } | null> {
  const api = docs(strapi, 'api::service.service');
  const existing = await api.findFirst({
    filters: { slug: data.slug as string },
    locale: 'en',
  } as never);
  if (existing) {
    strapi.log.info(`[seed] service (${label}): skipping — exists (${existing.documentId})`);
    return existing;
  }
  return await createEnAndRuDraft(strapi, 'api::service.service', data, label);
}

async function seedServices(strapi: Core.Strapi, assets: AssetMap) {
  // Top-level services first so sub-services can reference their parent.
  const topLevel = buildServices(assets);
  const created: Record<string, { documentId: string }> = {};
  for (const s of topLevel) {
    const entry = await ensureService(strapi, s, s.slug);
    if (entry) created[s.slug] = entry;
  }

  // Digital Marketing sub-services — Strategy Development, Franchise, Enterprise.
  const dm = created['digital-marketing'];
  if (!dm) {
    strapi.log.warn('[seed] digital-marketing parent not found — skipping sub-services');
    return;
  }
  for (const sub of buildDigitalMarketingSubServices(assets, dm.documentId)) {
    await ensureService(strapi, sub, sub.slug);
  }
}

// --------------------------------------------------------------------------
// FAQs
// --------------------------------------------------------------------------
const FAQS_EN = [
  {
    question: 'How do you price engagements?',
    answer: [
      p(
        'Most engagements run as a fixed monthly retainer scoped to a clear operating outcome. We do offer fixed-scope project work, but only when the system is small enough that a project frame fits.',
      ),
    ],
    category: 'general' as const,
    order: 10,
  },
  {
    question: 'Do you take ownership of the systems you build?',
    answer: [
      p(
        'Yes. We stay accountable for the system after launch — that includes operating, monitoring, and iterating it. We do not hand over a codebase and walk away.',
      ),
    ],
    category: 'general' as const,
    order: 20,
  },
  {
    question: 'What stack do you build on?',
    answer: [
      p(
        'We default to Next.js + Strapi + Postgres on a hardened VPS or Cloudflare-fronted stack. We pick the stack against the operating model, not the other way around.',
      ),
    ],
    category: 'services' as const,
    order: 30,
  },
];

async function seedFaqs(strapi: Core.Strapi) {
  const api = docs(strapi, 'api::faq.faq');
  if ((await api.count()) > 0) {
    strapi.log.info('[seed] faq: skipping — entries exist');
    return;
  }
  for (const f of FAQS_EN) {
    await createEnAndRuDraft(strapi, 'api::faq.faq', f, f.question.slice(0, 30));
  }
}

// --------------------------------------------------------------------------
// Partners (no localization — logos now attached from MinIO)
// --------------------------------------------------------------------------
function buildPartners(assets: AssetMap) {
  return [
    { name: 'AWS',     url: 'https://aws.amazon.com', order: 10, logo: aid(assets, 'partner.aws') },
    { name: 'OpenAI',  url: 'https://openai.com',    order: 20, logo: aid(assets, 'partner.openai') },
    { name: 'Shopify', url: 'https://shopify.com',   order: 30, logo: aid(assets, 'partner.shopify') },
    { name: 'Meta',    url: 'https://meta.com',      order: 40, logo: aid(assets, 'partner.meta') },
  ];
}

async function seedPartners(strapi: Core.Strapi, assets: AssetMap) {
  const api = docs(strapi, 'api::partner.partner');
  if ((await api.count()) > 0) {
    strapi.log.info('[seed] partner: skipping — entries exist');
    return;
  }
  for (const partner of buildPartners(assets)) {
    try {
      // Publish straight away when a logo is attached; fall back to draft if the
      // asset upload didn't land (admin can attach manually then).
      const status = partner.logo ? 'published' : 'draft';
      await api.create({ data: partner, status } as never);
      strapi.log.info(
        `[seed] partner (${partner.name}): ${status}` +
          (partner.logo ? ` (logo id=${partner.logo})` : ' — no logo, admin must attach'),
      );
    } catch (err) {
      strapi.log.error(`[seed] partner (${partner.name}) failed: ${(err as Error).message}`);
    }
  }
}

// --------------------------------------------------------------------------
// Site settings (single type, localized)
// --------------------------------------------------------------------------
const SITE_SETTINGS_EN = {
  siteName: 'WellsGroup',
  tagline: 'We engineer the systems your business runs on.',
  contactEmail: 'hello@wellsgroup.io',
  address: 'Remote — primary operations in Jakarta',
  socialLinks: [
    { platform: 'linkedin' as const, url: 'https://linkedin.com/company/wellsgroup' },
    { platform: 'x' as const, url: 'https://x.com/wellsgroup' },
  ],
  footerNote: '© WellsGroup. All rights reserved.',
  defaultSeo: {
    metaTitle: 'WellsGroup — Building Technology That Operates',
    metaDescription:
      'WellsGroup engineers the structural integrity of your business — building and operating unified digital infrastructure.',
    keywords: 'digital infrastructure, software engineering, operations',
    noindex: false,
  },
  primaryCta: {
    label: 'Book a System Consultation',
    href: '#contact',
    variant: 'primary' as const,
  },
  newsletter: {
    heading: 'Operating notes, occasionally',
    subheading:
      'A short letter when we ship something worth reading — never more than once a month.',
    ctaLabel: 'Subscribe',
    placeholder: 'you@example.com',
    formActionUrl: '/api/newsletter',
  },
};

async function seedSiteSettings(strapi: Core.Strapi) {
  const api = docs(strapi, 'api::site-setting.site-setting');
  const existing = await api.findFirst({ locale: 'en' } as never);
  if (existing) {
    strapi.log.info('[seed] site-setting: skipping — already exists');
    return;
  }
  const en = await api.create({ data: SITE_SETTINGS_EN, locale: 'en' });
  strapi.log.info('[seed] site-setting: EN created');
  try {
    const ru = await translateEntry(
      strapi,
      SITE_SETTINGS_EN as unknown as Record<string, unknown>,
      'api::site-setting.site-setting',
      'ru',
    );
    await api.create({ data: ru, locale: 'ru', documentId: en.documentId } as never);
    strapi.log.info('[seed] site-setting: RU created');
  } catch (err) {
    strapi.log.error(`[seed] site-setting RU failed: ${(err as Error).message}`);
  }
}

// --------------------------------------------------------------------------
// Main navigation (single type, localized)
// --------------------------------------------------------------------------
const NAV_EN = {
  items: [
    {
      label: 'About',
      children: [
        { label: 'Who we are', href: '/about/who-we-are' },
        { label: 'What we build', href: '/about/what-we-build' },
        { label: 'How we operate', href: '/about/how-we-operate' },
        { label: 'Our values', href: '/about/our-values' },
        { label: 'Long-term vision', href: '/about/long-term-vision' },
        { label: 'Industries we support', href: '/about/industries-we-support' },
      ],
    },
    {
      label: 'Services',
      children: [
        { label: 'Web Design & Development', href: '/services/web-design-and-development' },
        { label: 'Digital Marketing', href: '/services/digital-marketing' },
      ],
    },
    { label: 'Contact', href: '#contact' },
  ],
};

async function seedNavigation(strapi: Core.Strapi) {
  const api = docs(strapi, 'api::main-navigation.main-navigation');
  const existing = await api.findFirst({ locale: 'en' } as never);
  if (existing) {
    strapi.log.info('[seed] main-navigation: skipping — already exists');
    return;
  }
  const en = await api.create({ data: NAV_EN, locale: 'en' });
  strapi.log.info('[seed] main-navigation: EN created');
  try {
    const ru = await translateEntry(
      strapi,
      NAV_EN as unknown as Record<string, unknown>,
      'api::main-navigation.main-navigation',
      'ru',
    );
    await api.create({ data: ru, locale: 'ru', documentId: en.documentId } as never);
    strapi.log.info('[seed] main-navigation: RU created');
  } catch (err) {
    strapi.log.error(`[seed] main-navigation RU failed: ${(err as Error).message}`);
  }
}

// --------------------------------------------------------------------------
// Public entry point — called from src/index.ts bootstrap.
// --------------------------------------------------------------------------
export async function runSeed(strapi: Core.Strapi): Promise<void> {
  // Assets first so referencing entries can attach them at create time.
  const assets = await seedAssets(strapi);
  await seedPartners(strapi, assets);
  await seedSiteSettings(strapi);
  await seedNavigation(strapi);
  await seedHomePage(strapi, assets);
  await seedServices(strapi, assets);
  await seedFaqs(strapi);
}

/** @deprecated Kept for backwards-compat with src/index.ts before the modular split. */
export const seedHomePageIfEmpty = runSeed;
