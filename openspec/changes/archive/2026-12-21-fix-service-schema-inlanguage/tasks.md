# Tasks

- [x] 1.1 Remove invalid `inLanguage` from the `Service` JSON-LD node in `src/lib/seo-structured.ts` (keep `inLanguage` on `WebPage` and `FAQPage`).
- [x] 1.2 Add `forbiddenServiceInLanguage` check to `seo/structured-data` in `lint/seo-structured-data.js` and a test case in `lint/seo-structured-data.test.ts`.
- [x] 1.3 Run `vp check`, `vp test`, `vpr build`, `openspec validate --specs`, verify built `/services/interior` JSON-LD, and archive `fix-service-schema-inlanguage`.
