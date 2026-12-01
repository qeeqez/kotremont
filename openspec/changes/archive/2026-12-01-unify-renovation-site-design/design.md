## Context

The original yellow cat mark is the recognizable element of an otherwise recently redesigned site. The current dark hero and right-hand panel compete for attention, and the strong contact action is repeated alongside several unrelated action styles.

## Goals / Non-Goals

Establish a single visual system and make the homepage visually specific to renovation. Keep the existing URL structure, verified business content, contact destinations, and reviews viewer.

## Decisions

- Use warm off-white, charcoal, and original warm yellow so the brand has a clear accent. Reserve the filled yellow treatment for the direct WhatsApp action. Use visible text links and aligned arrows for navigation.
- Set the headline and lead image side by side at desktop widths, then stack them on phones. Give repair-type links their own structured row. Use illustrations of clean, finished spaces throughout the homepage and catalog. Keep the image caption adjacent to the illustration and the Instagram destination in the same area.
- Use the existing local system font stack with a shared display scale, stronger hierarchy and restrained line lengths. The browser can render this typography immediately.
- Use common spacing, header, heading and CTA rules for the catalog, service detail, contact and reviews pages. Match the themed export and fallback page to the main site.

- Reuse each category illustration as a small catalog thumbnail with a reserved aspect ratio and an appropriately sized image. Keep the illustrations identified as such.
- Add query examples driven by existing scope in the service data so all five pages provide concrete local guidance in indexable text. Present the examples as possible needs, without implying a completed company project.

## Risks / Trade-offs

The original Instagram media is represented by a link. The generated homepage illustration requires a visible label and its own reserved dimensions to avoid confusion and layout shifts.

## Migration Plan

Deploy the build with its local image, preview and manifest assets together. The existing links continue to resolve.
