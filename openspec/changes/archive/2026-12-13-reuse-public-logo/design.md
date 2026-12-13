# Design

## Context

`BrandLink` is rendered in both the header (`Header.tsx`) and footer (`Footer.tsx`), while `public/logo.svg` is served for `<link rel="icon" type="image/svg+xml" href="/logo.svg">` and `public/404.html` with `Cache-Control: public, max-age=31536000, immutable`.

## Goals / Non-Goals

**Goals:**

- Use `public/logo.svg` as the single source of truth for the brand logo.
- Avoid emitting `<link rel="preload" as="image" href="/logo.svg"/>` ahead of the hero LCP image in React 19 SSR.

**Non-Goals:**

- Changing visual appearance or header/footer layout.

## Decisions

- Render `<img src="/logo.svg" width="48" height="36" fetchPriority="low" alt="" />` inside `BrandLink`: React 19 SSR skips emitting an image `<link rel="preload">` when `fetchPriority === "low"`, keeping hero LCP preload priority intact while reusing the 1-year cached `/logo.svg`.
