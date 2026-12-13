# Proposal

## Why

Kot Remont has a live Google Business Profile (`https://maps.app.goo.gl/TUCrzG6tNkgDpFiXA`, canonical CID `https://www.google.com/maps?cid=13455211009433378057`), but the website neither links to it visibly nor connects it to the `HomeAndConstructionBusiness` structured data graph. Connecting the official site to the Google Business Profile via `hasMap`, `sameAs`, and visible footer/about links strengthens local entity corroboration across Google Search, Google Maps, AI Overviews, AI Mode, ChatGPT, and Perplexity.

## What Changes

- Add `googleMaps` (`https://maps.app.goo.gl/TUCrzG6tNkgDpFiXA`) and `googleMapsCid` (`https://www.google.com/maps?cid=13455211009433378057`) to `contact` in `src/config/content.ts`.
- Add `hasMap: contact.googleMapsCid` and include `contact.googleMapsCid` in `sameAs` on `HomeAndConstructionBusiness` in `src/lib/seo-structured.ts`.
- Expose a visible `Google Maps` link in `src/components/layout/Footer.tsx` (alongside WhatsApp, Telegram, and Instagram) and in the proof panel of `src/routes/about.tsx`.

## Capabilities

### New Capabilities

_(None.)_

### Modified Capabilities

- `site-seo`: Connect `HomeAndConstructionBusiness` JSON-LD to the verified Google Business Profile via `hasMap` and `sameAs`, backed by visible Google Maps links on the site.

## Impact

- Affected files: `src/config/content.ts`, `src/lib/seo-structured.ts`, `src/components/layout/Footer.tsx`, `src/routes/about.tsx`.
- Out of scope: Adding self-serving review ratings or unverified opening hours/street address.
