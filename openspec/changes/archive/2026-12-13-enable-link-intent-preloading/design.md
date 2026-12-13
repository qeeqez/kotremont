# Design

## Context

In `src/router.tsx`, `createRouter` was configured with `scrollRestoration: true`, `defaultPreloadStaleTime: 0`, and Paraglide URL rewriting (`deLocalizeUrl` / `localizeUrl`), but omitted `defaultPreload`. In `@tanstack/router-core` / `@tanstack/react-router`, `defaultPreload` defaults to `undefined` (off), so `useLinkProps` disables hover, focus, and touch preloading on all `<Link>` components unless overridden per link.

## Goals / Non-Goals

**Goals:**

- Enable intent-based preloading (`defaultPreload: "intent"`) globally for all internal `<Link>` elements.
- Cache preloaded static route data (`defaultPreloadStaleTime: 30_000`) so routes like `/services/$category` do not re-run their dynamic-import loader on repeated hovers or on click.
- Verify compatibility with `rewrite` (`deLocalizeUrl` / `localizeUrl`) across all locales and confirm footer language-switcher `<a href=...>` links stay full-document navigations.

**Non-Goals:**

- Converting `<Link>` elements to `preload="render"` or `preload="viewport"` (eagerly preloading every visible link).
- Changing footer language-switcher links to SPA `<Link>` navigation (incompatible with per-locale client bundle splitting in `src/client.tsx`).

## Decisions

- **Set `defaultPreload: "intent"` on `createRouter` in `src/router.tsx`**: Enables TanStack Router's built-in hover (`50ms` `defaultPreloadDelay`), focus, and touch-start preloading uniformly across all `<Link>` usages without per-component props.
- **Set `defaultPreloadStaleTime: 30_000` (replacing `0`)**: `0` is meant for external query caches (e.g., TanStack Query); here all routes are static/pure-client (`services_.$category.tsx` imports `@/config/services`), so `30_000` prevents redundant loader invocations on repeated hovers and click while keeping RouterCore's 30s default explicit.
- **Keep `rewrite` and `<a href=...>` language links unchanged**: `router.buildLocation` produces canonical `pathname` for `matchRoutes` and localized `publicHref` for `<a href>`, so intent preloading works identically on unprefixed `ru` and prefixed `/{locale}/...` routes while `Footer.tsx` language links remain full-document navigations.

## Risks / Trade-offs

- [Static service catalog data is imported when hovering `/services/$category` links] → Mitigated by `defaultPreloadDelay` (`50ms`) avoiding accidental pass-over preloads and `defaultPreloadStaleTime: 30_000` avoiding repeated loader execution.
