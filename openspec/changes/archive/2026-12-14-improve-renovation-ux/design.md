# Design

## Context

Prerendered pages share a header, footer, localized messages and a single inline stylesheet. Existing route hashes point to scope descriptions and reviews.

## Goals / Non-Goals

Keep navigation usable with keyboards, long translations and right-to-left scripts. Keep the existing illustration and link out to real work. No new backend, tracking, fonts or speculative portfolio entries.

## Decisions

- Share one native language dialog and keep ordinary navigation links. A compact menu replaces wrapping navigation on phones, with a fallback when scripting is unavailable.
- Use responsive grid areas for the hero and repair choices so the image does not push options off the first phone screen. Pair scope links with contextual message actions, preserving the information paths for visitors who are still comparing.
- Reuse localized WhatsApp templates and encode drafts in links. This keeps inquiries editable in WhatsApp and avoids collecting personal details on the site.
- Use section anchors for work groups so all work lists remain readable and searchable without expanding panels.

## Risks / Trade-offs

- Long text can overflow narrow grids. Allow wrapping, use logical spacing and exercise all locales.
- A persistent mobile action can cover content. Limit its visibility to relevant scrolling regions and check keyboard access and safe areas.

## Migration Plan

Ship with the static build. Reverting the change restores the previous presentation without a data migration.
