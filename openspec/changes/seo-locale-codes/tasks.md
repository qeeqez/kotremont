## 1. Norwegian og:locale fix

- [x] 1.1 Change `ogLocaleByLocale.no` in `src/lib/seo.ts` from `no_NO` to `nb_NO`.

## 2. Derive availableLanguages

- [x] 2.1 Replace the hardcoded 24-name `availableLanguages` array in `src/lib/seo-structured.ts` with a derivation from `locales` × `languageEnglishNames`.

## 3. Locale consistency check

- [x] 3.1 Add `scripts/check-locales.mjs` covering all nine locale surfaces; add `check:locales` script and lefthook `pre-push` hook.

## 4. Verification

- [x] 4.1 `bun run check:locales` passes.
- [x] 4.2 `bunx tsc --noEmit` passes.
- [x] 4.3 `bunx vp lint` is clean.
- [x] 4.4 `openspec change validate seo-locale-codes` passes.
