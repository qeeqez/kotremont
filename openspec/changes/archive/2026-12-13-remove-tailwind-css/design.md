# Design

## Context

See `proposal.md` for motivation. An audit of all TSX files (`src/routes/**`, `src/components/**`) and the compiled CSS bundle (`.cloudflare/output/v1/workers/default/assets/assets/index-*.css`) shows that:

- Only a single Tailwind utility class (`mt-5` on `<dl className="company-terms mt-5">` in `src/routes/contact.tsx`) is used across the codebase; all other styling lives in semantic classes in `src/index.css`.
- Tailwind v4 currently emits `@layer properties`, `@layer theme`, `@layer base` (Preflight), and false-positive scanned utility classes alongside `src/index.css`.
- `src/index.css` relies on specific Tailwind Preflight resets: `box-sizing: border-box`, `border: 0 solid`, `margin: 0` / `padding: 0` resets, `html` `line-height: 1.5` and `tab-size: 4`, `h1..h6` font inheritance, `a` color/text-decoration inheritance, `ol, ul, menu` `list-style: none`, `img, svg` `display: block` / `max-width: 100%; height: auto`, `button, input` font/color/transparent-background/border-radius resets, `::placeholder` styling, and `[hidden]` hiding.
- `@shadcn/lint` in `vite.config.ts` spawns a Tailwind v4 worker (`tailwindcss` + `components.json`) and cannot run without Tailwind installed.
- `tailwind.config.ts`, `components.json`, `@radix-ui/react-slot`, `class-variance-authority`, `cn`, `postcss`, and `tw-animate-css` have zero usage in `src/` or `scripts/`.

## Goals / Non-Goals

**Goals:**

- Preserve 100% identical computed styling, layout, typography, spacing, and cascade order across every route and component.
- Eliminate Tailwind CSS build/runtime CSS overhead and remove unused Tailwind/PostCSS/shadcn dependencies and configuration files.
- Keep `vp lint`, `vp fmt`, locale/i18n checks, OpenSpec validation, and `bun run build` passing cleanly.

**Non-Goals:**

- Changing visual design, layout, breakpoints, or CSS custom properties.
- Refactoring existing semantic CSS selectors in `src/index.css`.
- Modifying unrelated OpenSpec changes such as `remove-cn-reexport`.

## Decisions

1. **Wrap the base reset in `@layer base` in `src/index.css`**:
   - Keeps exact cascade precedence relative to unlayered component rules in `src/index.css` (e.g., `.language-search input`, `.service-questions summary`, `.property-grid ul`, `.home-estimate-steps`, `[hidden]`), just as Tailwind v4's `@layer base` did.
   - Alternative considered: unlayered reset rules at the top of `src/index.css`. Rejected because selectors like `button, input:where(...)` or `[hidden]:where(...)` could interact differently with unlayered rules.
   - Includes only the Preflight rules relevant to elements rendered by the app (`html, :host`, `*` / pseudo-elements, headings, `a`, `b, strong`, `small`, `ol, ul, menu`, `img, svg, ...`, `button, input, ...`, `::placeholder`, `[hidden]`), omitting unused Tailwind v4 `--tw-*` property layers, theme tokens, and form/table/markdown-only elements not present in `src/`.

2. **Replace `mt-5` with `.contact-terms`**:
   - Replace `mt-5` on `<dl className="company-terms mt-5">` in `src/routes/contact.tsx` with `contact-terms` and add `.contact-terms { margin-top: 1.25rem; }` in `src/index.css` (exact match for Tailwind v4's `calc(var(--spacing) * 5)` where `--spacing: 0.25rem`).
   - Alternative considered: `.contact-note + .company-terms`. Using an explicit `.contact-terms` class matches existing page-specific modifier naming (`.contact-note`, `.contact-quote`, `.proof-panel`, `.quote-panel`) and does not depend on DOM sibling order.

3. **Remove `@shadcn/lint` and unused shadcn/Tailwind packages together**:
   - `@shadcn/lint` requires `tailwindcss` v4 at runtime inside its worker and enforces Tailwind-specific rules (`shadcn/no-unknown-classes`, `shadcn/no-raw-colors`, `shadcn/no-arbitrary-values`, etc.). Keeping it without `tailwindcss` triggers worker errors and false positives on custom CSS classes.
   - Remove `@tailwindcss/vite`, `tailwindcss`, `tw-animate-css`, `postcss`, `@shadcn/lint`, `@radix-ui/react-slot`, `class-variance-authority`, and `cn` from `package.json`, delete `tailwind.config.ts` and `components.json`, and remove `tailwindcss()` and `@shadcn/lint` rules/overrides (including the stale `src/lib/og.server.tsx` override) from `vite.config.ts`.

## Risks / Trade-offs

- **Missing an implicit Preflight rule** → Mitigated by auditing every rule in the pre-change compiled `index-*.css` against all HTML tags used in `src/**/*.tsx`, keeping `@layer base` cascade behavior, and inspecting the post-build CSS and inlined HTML `<style>`.
- **Removing inline-style lint rule from `@shadcn/lint`** → `src/routes/` and `src/components/` already contain zero inline `style` props and rely solely on `src/index.css` classes; standard `oxlint` / `vite-plus` TypeScript, React, React-Perf, and JSX-a11y rules remain active in `vite.config.ts`.
