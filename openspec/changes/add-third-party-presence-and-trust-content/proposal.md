# Proposal

## Why

The site's on-site technical SEO, structured data, `llms.txt`, and 24-locale metadata are implemented and archived, but several third-party map profiles, analytics/indexing integrations, and optional E-E-A-T trust additions remain pending external accounts or owner-supplied material. Tracking them in one OpenSpec change keeps the backlog explicit alongside `publish-real-renovation-projects`.

## Already Confirmed Done (baseline)

- Cloudflare Redirect Rule `https://www.kotremont.com/* → https://kotremont.com/${1}` (301, preserve query string) is active (backed by proxied RFC 6666 `AAAA 100::` placeholder record; IPv6 client access is unaffected).
- Cloudflare Bot Fight Mode is confirmed not blocking crawlers.
- Google Business Profile (`https://www.google.com/maps?cid=13455211009433378057`) is verified and live.
- Google Search Console and Yandex Webmaster are submitted.

## What Changes (TODO backlog)

- Create and verify external map & directory profiles matching canonical NAP (`Кот Ремонт` / alternate `Kot Remont`, `Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`, `+90 (531) 4577870`) — avoiding keyword stuffing in the business name field — then wire verified URLs into `sameAs` and visible contact/footer links.
- Add analytics/monitoring and indexing push integrations (GA4 with AI-referral tracking, IndexNow for Bing/Yandex).
- Supply owner-verified trust content for `/about` (optional founder/lead-craftsman bio and written scope/exclusions for the up-to-24-month warranty).
- Run peer-relative CITE / CORE-EEAT / SERP audits once backlink exports and named Antalya competitors are available.
- Keep district landing pages deferred until unique real project photos and area-specific facts exist (avoiding thin doorway pages).

## Capabilities

Tracking backlog only (`skip_specs: true`). Add spec deltas in dedicated changes before modifying product behavior or public copy.

## Impact

- External services: Yandex Maps, 2GIS, Apple Maps, Bing Places, Facebook, GA4, IndexNow.
- Future repo touchpoints once URLs/material exist: `src/config/content.ts`, `src/lib/seo-structured.ts` (`sameAs`), `src/components/layout/Footer.tsx`, `src/routes/about.tsx`, `src/routes/contact.tsx`, and `messages/*.json`.
