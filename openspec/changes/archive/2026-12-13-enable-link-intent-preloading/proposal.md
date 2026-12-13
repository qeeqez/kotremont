# Proposal

## Why

Hovering internal `<Link>` elements in the app currently does not preload target routes because `createRouter` in `src/router.tsx` omits `defaultPreload` (which defaults to disabled in TanStack Router), and `defaultPreloadStaleTime: 0` would re-run static loaders on every repeated hover and click once preloading is enabled.

## What Changes

- Enable `defaultPreload: "intent"` on the TanStack Router instance in `src/router.tsx` so hovering, focusing, or touching internal `<Link>` elements preloads target route code chunks and loader data.
- Set `defaultPreloadStaleTime: 30_000` in `src/router.tsx` so static/pure-client route loaders (such as `/services/$category`) are not unnecessarily re-executed across repeated hovers and the ensuing navigation.
- Preserve plain `<a href=...>` full-document links for the footer language switcher so per-locale client bundle loading remains intact.

## Capabilities

### New Capabilities

### Modified Capabilities

- `company-website`: Require internal navigation links to preload target route modules and data on user intent while keeping footer language-switcher links as full-document navigations.

## Impact

- `src/router.tsx`
- Client route navigation and preloading across all internal `<Link>` elements (no change to SSR, prerender, or `<a href=...>` language-switcher links)
