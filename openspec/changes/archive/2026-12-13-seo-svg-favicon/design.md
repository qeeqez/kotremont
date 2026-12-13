# Design

## Context

`public/logo.svg` is already served statically with `Cache-Control: public, max-age=31536000, immutable`.

## Goals / Non-Goals

**Goals:**

- Declare `<link rel="icon" type="image/svg+xml" href="/logo.svg">` in `<head>` for all prerendered pages and `public/404.html`.

**Non-Goals:**

- Adding legacy `browserconfig.xml` / `mstile` artifacts.

## Decisions

- Keep `/favicon.ico` first as universal fallback, followed by `/logo.svg` (`type="image/svg+xml"`), `/icon.png` (`512x512`), and `/apple-touch-icon.png` (`180x180`).
