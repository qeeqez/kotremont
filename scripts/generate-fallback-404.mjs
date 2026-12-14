// Regenerates the static edge fallback (public/404.html) from the catalogs.
// The file is served as-is for requests that never reach the worker, so it
// cannot call message functions — this script bakes the fallback404_* strings
// of every locale into the page.
//
// Cloudflare serves this single file for every unknown address, so it localizes
// itself in the browser from the requested URL, mirroring the router (URL is
// the sole source of truth): /zh/nonexistent -> zh, anything without a
// supported locale prefix -> the base locale (ru, unprefixed links). The
// browser language is deliberately ignored. The markup itself stays Russian so
// the file is valid without scripting. The page carries `noindex` and is
// excluded from the sitemap.
//
// Run: vpr generate:fallback-404 (re-run after changing fallback404_* copy or branding).
import {readFileSync, writeFileSync} from "node:fs";
import {join} from "node:path";
import {loadUserConfig} from "vite-plus/config";
import {format} from "vite-plus/fmt";
import {brandAssets, logoPath, palette, paletteCss} from "../src/config/brand.ts";

const root = new URL("..", import.meta.url).pathname;
const messages = JSON.parse(readFileSync(join(root, "messages/ru.json"), "utf8"));
const settings = JSON.parse(readFileSync(join(root, "project.inlang/settings.json"), "utf8"));
const baseLocale = settings.baseLocale ?? "ru";
const rtlLocales = ["ar", "fa"];
const fields = ["title", "heading", "text", "nav", "services", "contact"];
// Per-locale strings embedded for the inline script; "<" is escaped so catalog
// text can never close the surrounding <script> element.
const localized = Object.fromEntries(
  settings.locales
    .filter((locale) => locale !== baseLocale)
    .map((locale) => {
      const catalog = JSON.parse(readFileSync(join(root, `messages/${locale}.json`), "utf8"));
      return [locale, Object.fromEntries(fields.map((field) => [field, catalog[`fallback404_${field}`]]))];
    })
);
const localizedJson = JSON.stringify(localized).replace(/</g, "\\u003c");

const html = `<!doctype html>
<!-- Generated from messages/*.json by scripts/generate-fallback-404.mjs — do not edit by hand. -->
<!-- Russian markup by default; the inline script localizes it from the URL locale prefix. -->
<!-- It is noindex and excluded from the sitemap. -->
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="${palette.white}" />
    <meta name="robots" content="noindex" />
    <title>${messages.fallback404_title}</title>
    <link rel="icon" href="${brandAssets.favicon}" />
    <link rel="icon" type="image/svg+xml" href="${logoPath}" />
    <style>
      ${paletteCss}
      :root {
        background: var(--white);
        color: var(--ink);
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
        color: var(--muted);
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
        border: 1px solid var(--control-line);
        border-radius: 6px;
        background: var(--white);
        color: inherit;
        font-weight: 700;
        text-decoration: none;
      }
      nav a:first-child {
        border-color: var(--ink);
        background: var(--ink);
        color: var(--white);
      }
      a:focus-visible {
        outline: 2px solid var(--ink);
        outline-offset: 4px;
      }
    </style>
  </head>
  <body>
    <main>
      <a class="brand" href="/"><img src="${brandAssets.logo}" width="48" height="36" alt="" /> ${messages.brand_name}</a>
      <h1 id="heading">${messages.fallback404_heading}</h1>
      <p id="text">${messages.fallback404_text}</p>
      <nav aria-label="${messages.fallback404_nav}">
        <a id="services" href="/services">${messages.fallback404_services}</a>
        <a id="contact" href="/contact">${messages.fallback404_contact}</a>
      </nav>
    </main>
    <script>
      // Localize from the URL's locale prefix (never the browser language).
      (function () {
        var strings = ${localizedJson};
        var rtl = ${JSON.stringify(rtlLocales)};
        var locale = location.pathname.split("/")[1].toLowerCase();
        var copy = Object.prototype.hasOwnProperty.call(strings, locale) ? strings[locale] : null;
        if (!copy) return;
        var root = document.documentElement;
        root.lang = locale;
        root.dir = rtl.indexOf(locale) === -1 ? "ltr" : "rtl";
        document.title = copy.title;
        document.getElementById("heading").textContent = copy.heading;
        document.getElementById("text").textContent = copy.text;
        document.querySelector("nav").setAttribute("aria-label", copy.nav);
        ["services", "contact"].forEach(function (key) {
          var link = document.getElementById(key);
          link.textContent = copy[key];
          link.setAttribute("href", "/" + locale + "/" + key);
        });
      })();
    </script>
  </body>
</html>
`;

const outputPath = join(root, "public/404.html");
const loaded = await loadUserConfig({cwd: root, fields: ["fmt"]});
const formatted = await format(outputPath, html, loaded?.config.fmt);
if (formatted.errors.length > 0) {
  throw new Error(`Failed to format public/404.html: ${formatted.errors.map((error) => error.message).join("; ")}`);
}
writeFileSync(outputPath, formatted.code);
console.log("public/404.html regenerated from messages/*.json");
