# Design

## Context

The project uses `@vitejs/plugin-react` 6.3.0 inside Vite Plus. That plugin exposes the `compiler` option and declares `oxc-transform-react >=0.152.0 <0.157.0` as an optional peer dependency.

## Goals / Non-Goals

**Goals:**

- Enable the native React Compiler transform in the existing React Vite plugin.
- Keep the optional peer dependency within the plugin's supported range.

**Non-Goals:**

- Configure custom React Compiler options or diagnostic behavior.

## Decisions

- Set `compiler: true` in the existing `viteReact()` call.
- Pin `oxc-transform-react` to `0.156.0`, the newest published version compatible with the installed plugin. Registry latest `0.158.0` is outside the peer range.

## Risks / Trade-offs

- [The native compiler is experimental] → Run the repository checks and production build to catch transform issues.
