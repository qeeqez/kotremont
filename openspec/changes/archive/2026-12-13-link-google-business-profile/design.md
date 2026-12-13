# Design

## Context

See `proposal.md`. `https://maps.app.goo.gl/TUCrzG6tNkgDpFiXA` resolves to Kot Remont's Google Maps place (`0x4bd7a597c437ec17:0xbaba831fd3339d09`, Knowledge Graph MID `/g/11_228yy3d`, canonical CID `13455211009433378057`).

## Goals / Non-Goals

**Goals:**

- Link the verified Google Business Profile in both machine-readable JSON-LD (`hasMap`, `sameAs`) and human-visible navigation (footer + `/about` proof panel).

**Non-Goals:**

- Emitting self-serving review/rating markup or unverified hours/address fields.

## Decisions

- Use `https://www.google.com/maps?cid=13455211009433378057` in `hasMap` and `sameAs` so search engines and AI entity graphs resolve the canonical Google Maps CID without chasing short-link redirects.
- Use `https://maps.app.goo.gl/TUCrzG6tNkgDpFiXA` for visible links labeled `Google Maps` (brand name, consistent with `WhatsApp`, `Telegram`, `Instagram`) so mobile and desktop visitors open the profile directly.

## Risks / Trade-offs

- [Short link deprecation] → Keep canonical CID URL in structured data and short app link in UI; both resolve to the same Google Business Profile.
