// Regenerates the static edge fallback (public/404.html) from the catalog.
// The file is served as-is for requests that never reach the worker, so it
// cannot call message functions — this script bakes messages/ru.json in.
//
// Why the fallback stays Russian-only: static hosts serve this file before any
// worker code runs, so there is no Accept-Language negotiation and no locale
// routing for it. Shipping 24 localized copies is not possible from a single
// fallback file. The SEO risk is intentionally low: the page carries
// `noindex`, is excluded from the sitemap, and only appears on dead ends.
// A small inline script below still prefixes the nav links (e.g.
// `/tr/services`) when the visitor's browser language matches a supported
// non-default locale, as a progressive enhancement.
//
// Run: vpr generate:fallback-404 (re-run after changing fallback404_* copy).
import {readFileSync, writeFileSync} from "node:fs";
import {join} from "node:path";

const root = new URL("..", import.meta.url).pathname;
const messages = JSON.parse(readFileSync(join(root, "messages/ru.json"), "utf8"));
const settings = JSON.parse(readFileSync(join(root, "project.inlang/settings.json"), "utf8"));
const baseLocale = settings.baseLocale ?? "ru";
const prefixedLocales = settings.locales.filter((locale) => locale !== baseLocale);

const html = `<!doctype html>
<!-- Generated from messages/ru.json by scripts/generate-fallback-404.mjs — do not edit by hand. -->
<!-- Russian-only by design: this static edge fallback is served as-is before the worker runs, -->
<!-- so no locale negotiation is possible. It is noindex and excluded from the sitemap. -->
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>${messages.fallback404_title}</title>
    <link rel="icon" href="/favicon.ico" />
    <style>
      :root {
        background: #fbfaf7;
        color: #24211e;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      }
      body {
        margin: 0;
      }
      main {
        max-width: 42rem;
        margin: clamp(42px, 13vw, 140px) auto;
        padding: 0 22px;
      }
      .brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        color: inherit;
        font-weight: 700;
        text-decoration: none;
      }
      h1 {
        margin: 28px 0 10px;
        font-size: clamp(2rem, 7vw, 3.65rem);
        letter-spacing: -0.035em;
        line-height: 1.05;
      }
      p {
        color: #60574d;
        line-height: 1.65;
      }
      nav {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 26px;
      }
      nav a {
        padding: 12px 16px;
        border: 1px solid #887c6e;
        border-radius: 6px;
        background: #fffefa;
        color: inherit;
        font-weight: 700;
        text-decoration: none;
      }
      nav a:first-child {
        border-color: #24211e;
        background: #24211e;
        color: #fffefa;
      }
      a:focus-visible {
        outline: 2px solid #684720;
        outline-offset: 4px;
      }
    </style>
  </head>
  <body>
    <main>
      <a class="brand" href="/"><img src="/logo.svg" width="48" height="36" alt="" /> ${messages.brand_name}</a>
      <h1>${messages.fallback404_heading}</h1>
      <p>${messages.fallback404_text}</p>
      <nav aria-label="${messages.fallback404_nav}">
        <a href="/services">${messages.fallback404_services}</a>
        <a href="/contact">${messages.fallback404_contact}</a>
      </nav>
    </main>
    <script>
      // Prefix the fallback nav links when the visitor's browser language
      // matches a supported non-default locale (progressive enhancement only).
      (function () {
        var supported = ${JSON.stringify(prefixedLocales)};
        var lang = (navigator.language || "${baseLocale}").slice(0, 2).toLowerCase();
        if (supported.indexOf(lang) === -1) return;
        document.querySelectorAll("nav a").forEach(function (link) {
          link.setAttribute("href", "/" + lang + link.getAttribute("href"));
        });
      })();
    </script>
  </body>
</html>
`;

writeFileSync(join(root, "public/404.html"), html);
console.log("public/404.html regenerated from messages/ru.json");
