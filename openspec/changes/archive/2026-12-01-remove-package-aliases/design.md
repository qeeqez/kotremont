# Design

## Context

The project already imports its `cn` helper directly where needed. The global Vite aliases affect every import in the dependency graph and can substitute `cn` for package APIs that are not compatible.

## Goals / Non-Goals

**Goals:**

- Let package imports resolve to the package they name.
- Confirm the build no longer fails on rewritten dependency imports.

**Non-Goals:**

- Change the `cn` helper or application imports.

## Decisions

- Remove the Vite aliases and retain `resolve.tsconfigPaths`.
- Run `vp check` and `vp build` after the removal.

## Risks / Trade-offs

- [A source file may still rely on an aliased package import] → Search the application source and use the production build to verify normal resolution.
