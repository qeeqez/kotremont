# Proposal

## Why

The site uses custom semantic CSS in `src/index.css` for all layout and visual styling, with only a single `mt-5` utility class left in `src/routes/contact.tsx`. Yet `@import "tailwindcss"` in `src/index.css`, `@tailwindcss/vite` in `vite.config.ts`, and unused Tailwind/PostCSS/shadcn dependencies still generate Preflight/utility CSS overhead and complicate the build and lint toolchain.

## What Changes

- Remove `@import "tailwindcss";` from `src/index.css` and replace the relied-upon Tailwind v4 Preflight resets with a focused `@layer base` reset so all element box-sizing, spacing, typography, list, media, link, and form defaults stay identical.
- Replace the single `mt-5` class in `src/routes/contact.tsx` with a dedicated `.contact-terms` rule in `src/index.css` (`margin-top: 1.25rem;`).
- Remove `@tailwindcss/vite` and `@shadcn/lint` (which depends on Tailwind v4 and `components.json`) from `vite.config.ts`.
- Remove unused Tailwind, PostCSS, and shadcn/UI packages (`tailwindcss`, `@tailwindcss/vite`, `tw-animate-css`, `postcss`, `@shadcn/lint`, `@radix-ui/react-slot`, `class-variance-authority`, `cn`) from `package.json`, delete `tailwind.config.ts` and `components.json`, and update `bun.lock`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a styling/build tooling refactor with zero product behavior or visual design changes (`skip_specs: true`).

## Impact

- `src/index.css`
- `src/routes/contact.tsx`
- `vite.config.ts`
- `package.json` and `bun.lock`
- Removal of `tailwind.config.ts` and `components.json`
