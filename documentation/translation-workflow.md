# Translation Workflow — EN → RU via OpenAI

How English content becomes Russian content on `wellsgroup.io`, including the admin-review gate that prevents unreviewed translations from going live.

## Source of truth

- **English** is the source language. All marketing copy is authored in English first.
- **Russian** is generated from English via OpenAI, then saved as a **draft** in Strapi.
- A human admin must review and **publish** the Russian draft before visitors see it.

Russian content is never auto-published — this is enforced in the lifecycle code (`apps/cms/src/index.ts`) and is a hard requirement from the spec (§6 acceptance criteria).

---

## Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│ Strapi admin                                                     │
│  1. Admin creates / edits an English `Page` entry                │
│  2. Admin clicks Publish                                         │
└──────────────────────────────────────────────────────────────────┘
                          │ afterUpdate / afterCreate lifecycle
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│ apps/cms/src/index.ts                                            │
│  - Detects publish on a localized content type                   │
│  - For each target locale ("ru"):                                │
│      a. Skip if a localization already exists                    │
│      b. Otherwise call apps/cms/src/services/translate.ts        │
│         (OpenAI Chat Completions, gpt-4o-mini by default)        │
│      c. Save the result as a draft (publishedAt: null)           │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│ Strapi admin (RU view)                                           │
│  3. Admin reviews / edits the auto-translated draft              │
│  4. Admin clicks Publish — RU content is now live                │
└──────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│ Frontend                                                         │
│  - /ru/... fetches the published RU version                      │
│  - / (EN) is unaffected                                          │
└──────────────────────────────────────────────────────────────────┘
```

---

## What gets translated

The lifecycle inspects each content type's schema and translates **only**:

- Attributes of type `string`, `text`, or `richtext`
- That are flagged `pluginOptions.i18n.localized = true`

Untouched: relations, media, dates, booleans, numbers, JSON, structured `blocks` (Strapi's rich-text JSON), the `slug` field (deliberately non-localized — same slug across locales).

If you want a string field copied verbatim across locales (e.g. a brand name), make it **non-localizable** in the schema. The lifecycle will skip it.

---

## How to add a new locale

Today: only EN (source) and RU (target).

To add another (e.g. Spanish):

1. **Frontend:** add `"es"` to `LOCALES` in `apps/web/src/lib/i18n.ts`. Add a label in `LOCALE_LABELS`. Update `[locale]/layout.tsx` `generateStaticParams` if needed.
2. **Strapi:** in admin → Settings → Internationalization → **Add new locale** → "Spanish (es)".
3. **Translation backend:** add an entry to `SYSTEM_PROMPT_BY_LOCALE` in `apps/cms/src/services/translate.ts`:
   ```ts
   es: 'You are a professional translator. Translate the following English marketing copy to Spanish. Preserve formatting, line breaks, brand names, and product names. Do not add explanations — return only the translated text.',
   ```
4. Add `"es"` to `TARGET_LOCALES` in `apps/cms/src/index.ts`.
5. Restart Strapi. New EN publishes will draft an ES version too.

---

## How to manually retry a translation

If an OpenAI call fails (rate limit, transient network), the lifecycle logs the error but **does not block** the EN entry from publishing — by design. To retry:

1. Open the entry in Strapi admin.
2. Switch to RU locale (top-right locale picker in the entry editor).
3. If a draft exists, delete it (or just edit it directly).
4. Switch back to EN, save (no need to re-publish).
5. The lifecycle re-fires and creates a fresh RU draft.

---

## Cost & rate-limit considerations

- Default model is `gpt-4o-mini` — `~$0.15` per 1M input tokens, `~$0.60` per 1M output tokens (at time of writing). A typical marketing page (1–2k words) costs well under a cent per translation.
- Override via env: `OPENAI_TRANSLATE_MODEL=gpt-4o` for higher fidelity (10× cost).
- The lifecycle only fires on **publish**, not on every keystroke. Save-without-publish doesn't call OpenAI.
- If `OPENAI_API_KEY` is unset, translation is a no-op — RU drafts mirror the EN text. Useful for local dev without burning OpenAI quota.

---

## Why we don't use Google Translate / browser translation

The spec (§6) explicitly forbids both. Reasons:

- **Browser translation** doesn't survive SSR / SEO — search engines see only EN.
- **Google Translate** is unreviewable; we can't gate publication on admin approval.
- **OpenAI** lets us prompt for marketing tone, brand voice, terminology consistency.

If we ever need to compare quality, the prompt in `translate.ts` is the only thing to tune.

---

## Security

- `OPENAI_API_KEY` is **server-side only** (set in `infra/docker/.env` on the VPS, never `NEXT_PUBLIC_*`, never in `apps/web`).
- The frontend has no direct path to OpenAI — all calls flow through Strapi's lifecycle, never as a public endpoint.
- The `translate.ts` service catches every error and degrades gracefully — a failed call never surfaces a stack trace, just logs server-side.

---

## Files

| Path | Role |
| --- | --- |
| `apps/cms/src/services/translate.ts` | OpenAI client + `translateText` / `translateObject` helpers |
| `apps/cms/src/index.ts` | Lifecycle subscriber that drafts RU entries on EN publish |
| `apps/cms/src/api/page/content-types/page/schema.json` | Marks `Page.title`, `Page.seo`, `Page.sections` as i18n-localized |
| `apps/cms/.env.example` / `infra/docker/.env.example` | `OPENAI_API_KEY`, `OPENAI_TRANSLATE_MODEL` |
