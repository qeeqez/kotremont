import {brand} from "@/config/content";
import {toOgAssetPath} from "@/config/identifiers";
import {m} from "@/paraglide/messages.js";
import {baseLocale, deLocalizeHref, getLocale, locales, localizeHref} from "@/paraglide/runtime.js";

export const siteUrl = "https://kotremont.com";

export function getSocialImageUrl(path = "/", locale: (typeof locales)[number] = getLocale()) {
  return localizedAbsoluteUrl(toOgAssetPath(deLocalizeHref(path)), locale);
}

const ogLocaleByLocale: Record<string, string> = {
  ru: "ru_RU",
  tr: "tr_TR",
  en: "en_US",
  uk: "uk_UA",
  kk: "kk_KZ",
  ky: "ky_KG",
  hy: "hy_AM",
  az: "az_AZ",
  uz: "uz_UZ",
  tg: "tg_TJ",
  ar: "ar_AR",
  fa: "fa_IR",
  de: "de_DE",
  be: "be_BY",
  ka: "ka_GE",
  tk: "tk_TM",
  lt: "lt_LT",
  no: "nb_NO",
  sv: "sv_SE",
  da: "da_DK",
  fi: "fi_FI",
  nl: "nl_NL",
  pl: "pl_PL",
  zh: "zh_CN",
};

export function normalizeLocalizedHref(path: string, locale: (typeof locales)[number] = getLocale()) {
  const localized = localizeHref(path, {locale});
  if (localized.startsWith("/")) {
    const url = new URL(localized, siteUrl);
    url.pathname = url.pathname.replace(/\/+$/, "") || "/";
    return `${url.pathname}${url.search}${url.hash}`;
  }
  return localized;
}

export function getOgLocaleAlternates(locale: (typeof locales)[number] = getLocale()) {
  return locales.filter((alternate) => alternate !== locale).map((alternate) => ogLocaleByLocale[alternate] ?? alternate);
}

export function localizedAbsoluteUrl(path: string, locale: (typeof locales)[number] = getLocale()) {
  const href = locale === baseLocale ? path : localizeHref(path, {locale});
  const url = new URL(href, siteUrl);
  url.pathname = url.pathname.replace(/\/+$/, "") || "/";
  return url.toString();
}

export type BreadcrumbTrailItem = {
  name: string;
  item: string;
};

type BreadcrumbPage = {
  name: string;
  path: string;
};

// Single source of truth for breadcrumb trails, shared by PageIntro's visible
// trail and route head() metadata. Paths may be canonical (unprefixed) route
// paths or already-localized router pathnames: the locale prefix is always
// stripped with deLocalizeHref before re-localizing, so item URLs can never
// double-prefix (e.g. "/tr/tr/services") and always equal the
// createSeoMetadata canonicals for the same path and locale.
export function getBreadcrumbItems(current: BreadcrumbPage, parent?: "services") {
  const path = deLocalizeHref(current.path);
  return [
    {name: m.breadcrumbs_home(), item: localizedAbsoluteUrl("/")},
    ...(parent === "services" ? [{name: m.breadcrumbs_services(), item: localizedAbsoluteUrl("/services")}] : []),
    {name: current.name, item: localizedAbsoluteUrl(path)},
  ];
}

export function getBreadcrumbStructuredData(items: readonly BreadcrumbTrailItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({name, item}, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

// Serialize JSON-LD for <script> injection: escape "<" so a "</script>"
// sequence in content can never terminate the script element. "\u003c" is
// valid JSON string escaping and parses back to "<".
export function serializeJsonLd<T>(data: T) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

type SeoMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function createSeoMetadata({title, description, path}: SeoMetadataOptions) {
  if (!import.meta.env.SSR) {
    return {
      meta: [{title}, {name: "description", content: description}],
      links: [],
    };
  }
  const locale = getLocale();
  const cleanPath = deLocalizeHref(path).replace(/\/+$/, "") || "/";
  const localizedUrl = localizedAbsoluteUrl(cleanPath, locale);
  const ogLocale = ogLocaleByLocale[locale] ?? locale;
  const socialImageUrl = getSocialImageUrl(cleanPath, locale);
  const socialImageAlt = cleanPath === "/" ? m.seo_og_image_alt() : title;

  return {
    meta: [
      {title},
      {name: "description", content: description},
      {property: "og:site_name", content: brand.name},
      {property: "og:type", content: "website"},
      {property: "og:locale", content: ogLocale},
      {property: "og:title", content: title},
      {property: "og:description", content: description},
      {property: "og:url", content: localizedUrl},
      {property: "og:image", content: socialImageUrl},
      {property: "og:image:type", content: "image/png"},
      {property: "og:image:width", content: "1200"},
      {property: "og:image:height", content: "630"},
      {property: "og:image:alt", content: socialImageAlt},
      {name: "twitter:card", content: "summary_large_image"},
      {name: "twitter:title", content: title},
      {name: "twitter:description", content: description},
      {name: "twitter:image", content: socialImageUrl},
      {name: "twitter:image:alt", content: socialImageAlt},
    ],
    links: [
      {rel: "canonical", href: localizedUrl},
      ...locales.map((alternate) => ({
        rel: "alternate",
        hreflang: alternate,
        href: localizedAbsoluteUrl(path, alternate),
      })),
      {rel: "alternate", hreflang: "x-default", href: localizedAbsoluteUrl(path, baseLocale)},
    ],
  };
}

export function getHomeSeo() {
  return createSeoMetadata({title: m.seo_home_title(), description: m.seo_home_description(), path: "/"});
}

export function getNotFoundSeo() {
  return {
    meta: [
      {title: m.fallback404_title()},
      {name: "description", content: m.fallback404_text()},
      {name: "robots", content: "noindex,nofollow"},
    ],
  };
}
