import {baseLocale, locales, localizeHref} from "@/paraglide/runtime.js";
import {getServices} from "@/config/services";
import {siteUrl} from "@/lib/seo";

export function getSitemapPaths() {
  return ["/", "/about", "/services", ...getServices().map(({slug}) => "/services/" + slug), "/reviews", "/contact"];
}

function localizedAbsoluteUrl(path: string, locale: string) {
  if (locale === baseLocale) return new URL(path, siteUrl).toString();
  const localized = localizeHref(path, {locale: locale as (typeof locales)[number]});
  return new URL(localized, siteUrl).toString();
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function getLocaleUrls(path: string) {
  const canonical = localizedAbsoluteUrl(path, baseLocale);
  const alternates = locales.map((locale) => ({locale, href: localizedAbsoluteUrl(path, locale)}));
  return {canonical, alternates};
}

export function renderSitemapIndex() {
  const entries = locales
    .map((locale) => `  <sitemap>\n    <loc>${escapeXml(`${siteUrl}/sitemap-${locale}.xml`)}</loc>\n  </sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>`;
}

export function renderLocaleSitemap(targetLocale: string) {
  const urls = getSitemapPaths()
    .map((path) => {
      const {canonical, alternates} = getLocaleUrls(path);
      const loc = localizedAbsoluteUrl(path, targetLocale);
      const links = alternates
        .map(({locale, href}) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(href)}" />`)
        .join("\n");
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${links}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(canonical)}" />\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;
}
