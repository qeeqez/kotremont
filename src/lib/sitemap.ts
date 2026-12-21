import {baseLocale, locales} from "@/paraglide/runtime.js";
import {serviceSlugs} from "@/config/identifiers";
import {localizedAbsoluteUrl, siteUrl} from "@/lib/seo";
import {sitemapDates} from "virtual:sitemap-dates";

export function getSitemapPaths() {
  return ["/", "/about", "/services", ...serviceSlugs.map((slug) => "/services/" + slug), "/reviews", "/contact"];
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function getLocaleUrls(path: string) {
  const canonical = localizedAbsoluteUrl(path, baseLocale);
  const alternates = locales.map((locale) => ({locale, href: localizedAbsoluteUrl(path, locale)}));
  return {canonical, alternates};
}

export function getSitemapLastmod(locale: (typeof locales)[number], path: string): string | undefined {
  return sitemapDates[`${locale}:${path}`];
}

function getLocaleMaxLastmod(locale: (typeof locales)[number]): string | undefined {
  let maxDate: string | undefined;
  for (const path of getSitemapPaths()) {
    const date = getSitemapLastmod(locale, path);
    if (date && (!maxDate || date > maxDate)) {
      maxDate = date;
    }
  }
  return maxDate;
}

export function renderSitemapIndex() {
  const entries = locales
    .map((locale) => {
      const lastmod = getLocaleMaxLastmod(locale);
      const lastmodLine = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
      return `  <sitemap>\n    <loc>${escapeXml(`${siteUrl}/sitemap-${locale}.xml`)}</loc>${lastmodLine}\n  </sitemap>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>`;
}

export function renderLocaleSitemap(targetLocale: (typeof locales)[number]) {
  const urls = getSitemapPaths()
    .map((path) => {
      const {canonical, alternates} = getLocaleUrls(path);
      const loc = localizedAbsoluteUrl(path, targetLocale);
      const lastmod = getSitemapLastmod(targetLocale, path);
      const lastmodLine = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
      const links = alternates
        .map(({locale, href}) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(href)}" />`)
        .join("\n");
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodLine}\n${links}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(canonical)}" />\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;
}
