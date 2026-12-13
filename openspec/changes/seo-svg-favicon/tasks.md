# Tasks

## 1. SVG Favicon Links

- [ ] 1.1 Add `{rel: "icon", type: "image/svg+xml", href: "/logo.svg"}` in `src/routes/__root.tsx` and `<link rel="icon" type="image/svg+xml" href="/logo.svg" />` in `scripts/generate-fallback-404.mjs`, then run `bun run generate:fallback-404`.
- [ ] 1.2 Run `vp lint`, `check:locales`, `check:i18n`, `check:i18n:coverage`, and `bun run build`, verifying `/logo.svg` icon link appears in prerendered HTML and `public/404.html`.
