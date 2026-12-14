# Design

## Context

The website, static fallback, web app manifest and rendered social cards have separate color declarations. Brand assets are cached for one year.

## Goals / Non-Goals

Keep the approved color hierarchy, the existing cat geometry, icon sizes, languages and page layouts. No theme selector or new runtime dependencies.

## Decisions

- Use existing CSS variables for the palette and derive hover and dark surface colors from the same neutrals. Retain clearly visible keyboard focus on light and dark surfaces.
- Compile site icons from the updated vector, preserving white backgrounds and maskable padding. Refresh the displayed brand mark with a versioned URL and retain canonical asset paths for crawlers.
- Use white cards with navy type and a yellow accent for sharing. Regenerate the static fallback from its source so future builds preserve the palette.

## Risks / Trade-offs

- External caches can retain previous icons and social cards. Keep canonical paths available and verify newly built files.
- Pale backgrounds can obscure borders. Check text, control states and focused elements on their actual surfaces.
