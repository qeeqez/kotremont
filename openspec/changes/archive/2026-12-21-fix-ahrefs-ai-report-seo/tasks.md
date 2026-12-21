# Tasks

## 1. Structured Data & Freshness Signals

- [x] 1.1 Update `src/lib/seo-structured.ts` so `#business` declares `@type: ["HomeAndConstructionBusiness", "Organization"]`, `url: "https://kotremont.com/"`, and `contactPoint.areaServed` (`Antalya Province`).
- [x] 1.2 Add `publisher: {"@id": businessId}` and truthful `dateModified` (from `src/lib/sitemap-dates.ts`, omitted when absent) to `AboutPage`, `ContactPage`, `CollectionPage` (`/services`, `/reviews`), a `WebPage` node on `/`, and a `WebPage` node inside `getServiceStructuredData` on `/services/{slug}`; wire the homepage `WebPage` node in `src/routes/index.tsx`.
- [x] 1.3 Track `src/config/service-summaries.ts` for `/` and `/services` in `scripts/generate-sitemap-dates.mjs`.

## 2. IndexNow Verification & Submission

- [x] 2.1 Add the generated public IndexNow verification key file `public/5553a7a24ee320a89b4a9c64a9de4eb4.txt`.
- [x] 2.2 Add `scripts/submit-indexnow.mjs` (supporting `--all`, `--since`, `--urls`, `--dry-run`, and default changed detection) and register `submit:indexnow` in `package.json`.
- [x] 2.3 Mark task `2.2` complete in `openspec/changes/add-third-party-presence-and-trust-content/tasks.md`.

## 3. Verification & Archive

- [x] 3.1 Run `vp check`, `vp test`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate --specs`, `vpr build`, and `vpr submit:indexnow -- --dry-run`.
- [x] 3.2 Inspect built HTML JSON-LD (`/` and `/about` and `/services/interior` and `/reviews`) and confirm `@type`, `dateModified`, `publisher`, and IndexNow key output.
- [x] 3.3 Sync deltas and archive `fix-ahrefs-ai-report-seo` so main specs reflect implemented behavior.
