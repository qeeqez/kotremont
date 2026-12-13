# Proposal

## Why

The current `seo_home_description` and service-area copy across all 24 locales use overly rigid wording ("ремонт только в Анталии" / "exclusively in Antalya") that reads unnaturally in Google SERP snippets and Schema.org `HomeAndConstructionBusiness.description`. Rewriting these strings into natural, high-CTR SEO copy keeps the Antalya and nearby Antalya Province, Türkiye geography crystal clear without harsh restrictive phrasing.

## What Changes

- Rewrite `seo_home_description` and the related Antalya service-area strings (`contact_intro_description`, `contact_note`, `home_service_area_p2`, `service_area_exclusivity_title`, `service_area_exclusivity_text`) in `messages/ru.json` to remove harsh "только"/"исключительно" wording while keeping Antalya & nearby areas in Türkiye unmistakable and <=160 characters for meta descriptions.
- Naturally translate and adapt the 6 updated strings across all 23 other `messages/*.json` locales via a Gemini 4 Hydrogen subagent, verifying every description remains <=160 characters.
- Keep `HomeAndConstructionBusiness` as the primary Schema.org `@type` (optimal multi-trade renovation category).

## Capabilities

### New Capabilities

_(None.)_

### Modified Capabilities

- `site-seo`: Express Antalya & nearby Antalya Province, Türkiye service geography in natural, high-CTR SEO copy without harsh "only"/"exclusively" wording.

## Impact

- Affected files: `messages/*.json` (all 24 locale files).
- Out of scope: Schema `@type` changes (`HomeAndConstructionBusiness` remains optimal).
