# Tasks

## 1. Public Repository Documentation & Metadata

- [x] 1.1 Add `LICENSE` (MIT License, Max Sosnovsky `qeeqez@gmail.com`) at the repository root.
- [x] 1.2 Add open-source metadata (`description`, `homepage`, `repository`, `bugs`, `author`, `license`) to `package.json` while preserving `"private": true`.
- [x] 1.3 Write `README.md` with the `public/logo.svg` header, live URL (`https://kotremont.com`), architecture overview, tech stack, routes & 24-locale i18n reference, Vite+ (`vp`) / Bun commands, OpenSpec/Lefthook workflow, Cloudflare deployment notes, and reuse/MIT notes.
- [x] 1.4 Run `vp check`, `vp fmt --check`, `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, `openspec validate --specs`, and `bun run build` to verify formatting, checks, and build integrity.
