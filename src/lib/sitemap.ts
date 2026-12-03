import {baseLocale, locales} from "@/paraglide/runtime.js";
import {getServices} from "@/config/services";
import {localizedAbsoluteUrl, siteUrl} from "@/lib/seo";

export function getSitemapPaths() {
  return ["/", "/about", "/services", ...getServices().map(({slug}) => "/services/" + slug), "/reviews", "/contact"];
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function getLocaleUrls(path: string) {
  const canonical = localizedAbsoluteUrl(path, baseLocale);
  const alternates = locales.map((locale) => ({locale, href: localizedAbsoluteUrl(path, locale)}));
  return {canonical, alternates};
}

/**
 * Freshness source for sitemap `<lastmod>` values: the build date (UTC).
 * Per-page mtimes are unavailable inside prerendered server handlers and git
 * history is not accessible at render time, so the prerender (build) date is
 * the deterministic, honest "last generated" signal for this fully static site.
 * It is uniform across all sitemap URLs within a single build.
 */
export function getSitemapLastmod(now: Date = new Date()) {
  return now.toISOString().slice(0, 10);
}

export function renderSitemapIndex() {
  const lastmod = getSitemapLastmod();
  const entries = locales
    .map(
      (locale) =>
        `  <sitemap>\n    <loc>${escapeXml(`${siteUrl}/sitemap-${locale}.xml`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>`;
}

export function renderLocaleSitemap(targetLocale: (typeof locales)[number]) {
  const lastmod = getSitemapLastmod();
  const urls = getSitemapPaths()
    .map((path) => {
      const {canonical, alternates} = getLocaleUrls(path);
      const loc = localizedAbsoluteUrl(path, targetLocale);
      const links = alternates
        .map(({locale, href}) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(href)}" />`)
        .join("\n");
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${links}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(canonical)}" />\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;
}
