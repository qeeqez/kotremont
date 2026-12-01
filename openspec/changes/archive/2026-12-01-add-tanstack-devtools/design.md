# Design

## Context

The Vite config already uses `lazyPlugins` for deferred plugin loading. The root route renders the full document and is the router's recommended location for Router Devtools.

## Goals / Non-Goals

**Goals:**

- Load the Devtools Vite plugin first through the existing `lazyPlugins` callback.
- Display Router inspection in the React Devtools shell during development.
- Keep all devtools code out of production output.

**Non-Goals:**

- Add custom Devtools panels or change application behavior.

## Decisions

- Use `@tanstack/devtools-vite` `devtools()` first in `lazyPlugins`, as required by its Vite integration.
- Render `TanStackDevtools` with `TanStackRouterDevtoolsPanel` in the root route. The Vite plugin's default production stripping covers the React devtools adapter imports.
- Pin compatible exact versions: Router `1.170.46`, Start `1.170.0`, React Devtools `0.10.15`, Router Devtools `1.167.4`, and Devtools Vite `0.8.7`.

## Risks / Trade-offs

- [A version mismatch can break peer compatibility] → Keep Router and Start aligned with the currently installed release line and verify via `vp check` and a production build.
