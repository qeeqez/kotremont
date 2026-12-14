# Design

## Context

The document and standalone fallback need CSS. Manifests and the social image renderer need literal colors. Standalone icons must work independently of page styles.

## Goals / Non-Goals

Keep the current palette, responsive geometry, interaction states and public asset paths. Avoid an additional stylesheet request or runtime DOM reads.

## Decisions

Define the palette once in a small module, expose its values as CSS custom properties and reuse the same definitions directly outside CSS. Centralize versioned icon URLs. Share component classes for common styles and retain local overrides where sizes or states differ. Keep standalone SVG colors verifiable against the palette.

## Risks / Trade-offs

Generated fallback HTML can become stale, so check its colors and asset URL. Verify the rendered site with and without scripts and check both text directions after changing the cascade.
