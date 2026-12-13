# Tasks

## 1. Replace Tailwind CSS with explicit base resets and semantic rule

- [x] 1.1 Replace `@import "tailwindcss";` in `src/index.css` with a focused `@layer base` reset covering all relied-upon Preflight defaults, add `.contact-terms { margin-top: 1.25rem; }`, and verify `src/index.css` contains no Tailwind directives.
- [x] 1.2 Replace `mt-5` with `contact-terms` in `src/routes/contact.tsx` and verify no Tailwind utility classes remain in `src/`.

## 2. Remove Tailwind, PostCSS, and shadcn tooling and dependencies

- [x] 2.1 Remove `@tailwindcss/vite` and `@shadcn/lint` plugin/rules from `vite.config.ts` and verify `bun x vp lint` passes with zero warnings or errors.
- [x] 2.2 Delete `tailwind.config.ts` and `components.json`, remove `tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `postcss`, `@shadcn/lint`, `@radix-ui/react-slot`, `class-variance-authority`, and `cn` from `package.json`, and run `bun install` to update `bun.lock`.

## 3. Formatting, checks, and build verification

- [x] 3.1 Run `bun x vp fmt --write` on modified files, `bun x vp lint`, `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, `openspec validate --specs`, and `bun run build`.
- [x] 3.2 Inspect the built CSS size/gzip size and `.cloudflare/output/v1/workers/default/assets/index.html` `<style>` output to confirm clean, complete styling with zero missing rules.

## Workflow follow-up

- Archive the completed `remove-tailwind-css` change and verify `openspec list --json` and `openspec validate --specs`.
