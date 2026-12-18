# Proposal

## Why

Cloudflare Workers Static Assets rejects `/*/og/*` in `public/_headers` because only one `*` wildcard is allowed per path rule (`Only one wildcard is allowed per rule. Use a named placeholder (e.g. :project) instead. Skipping /*/og/*.`).

## What Changes

- Replace `/*/og/*` in `public/_headers` with `/:locale/og/*` so localized OG images receive the intended `Cache-Control: public, max-age=31536000, immutable` header without Cloudflare skipping the rule.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- None (`skip_specs: true` — configuration syntax fix for existing immutable OG caching behavior).

## Impact

- `public/_headers`
