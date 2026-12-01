import {brand, contact} from "@/config/content";
import {m} from "@/paraglide/messages.js";
import {baseLocale, getLocale, locales, localizeHref} from "@/paraglide/runtime.js";

export const siteUrl = "https://kotremont.com";

export function getSocialImageUrl() {
  return `${siteUrl}/og-image-${getLocale()}.png`;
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
  tk: "tk_TR",
  lt: "lt_LT",
  no: "no_NO",
  sv: "sv_SE",
  da: "da_DK",
  fi: "fi_FI",
  nl: "nl_NL",
  pl: "pl_PL",
  zh: "zh_CN",
};
const inLanguageByLocale: Record<string, string> = {
  ru: "ru-RU",
  tr: "tr-TR",
  en: "en-US",
  uk: "uk-UA",
  kk: "kk-KZ",
  ky: "ky-KG",
  hy: "hy-AM",
  az: "az-AZ",
  uz: "uz-UZ",
  tg: "tg-TJ",
  ar: "ar-AR",
  fa: "fa-IR",
  de: "de-DE",
  be: "be-BY",
  ka: "ka-GE",
  tk: "tk-TR",
  lt: "lt-LT",
  no: "no-NO",
  sv: "sv-SE",
  da: "da-DK",
  fi: "fi-FI",
  nl: "nl-NL",
  pl: "pl-PL",
  zh: "zh-CN",
};

function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

function localizedPath(path: string, locale: string) {
  if (locale === baseLocale) return path;
  return localizeHref(path, {locale: locale as (typeof locales)[number]});
}

type SeoMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function createSeoMetadata({title, description, path}: SeoMetadataOptions) {
  const locale = getLocale();
  const canonicalPath = localizedPath(path, baseLocale);
  const canonicalUrl = absoluteUrl(canonicalPath);
  const localizedUrl = absoluteUrl(localizedPath(path, locale));
  const ogLocale = ogLocaleByLocale[locale] ?? locale;

  return {
    meta: [
      {title},
      {name: "description", content: description},
      {property: "og:site_name", content: brand.name},
      {property: "og:type", content: "website"},
      {property: "og:locale", content: ogLocale},
      ...locales
        .filter((alternate) => alternate !== locale)
        .map((alternate) => ({property: "og:locale:alternate", content: ogLocaleByLocale[alternate] ?? alternate})),
      {property: "og:title", content: title},
      {property: "og:description", content: description},
      {property: "og:url", content: localizedUrl},
      {property: "og:image", content: getSocialImageUrl()},
      {property: "og:image:width", content: "1200"},
      {property: "og:image:height", content: "630"},
      {property: "og:image:alt", content: m.seo_og_image_alt()},
      {name: "twitter:card", content: "summary_large_image"},
      {name: "twitter:title", content: title},
      {name: "twitter:description", content: description},
      {name: "twitter:image", content: getSocialImageUrl()},
    ],
    links: [
      {rel: "canonical", href: canonicalUrl},
      ...locales.map((alternate) => ({
        rel: "alternate",
        hreflang: alternate,
        href: absoluteUrl(localizedPath(path, alternate)),
      })),
      {rel: "alternate", hreflang: "x-default", href: canonicalUrl},
    ],
  };
}

export function getHomeSeo() {
  return createSeoMetadata({title: m.seo_home_title(), description: m.seo_home_description(), path: "/"});
}

const businessPhone = contact.telephone.slice(4);
const businessId = `${siteUrl}/#business`;

export function getBusinessStructuredData() {
  const locale = getLocale();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": businessId,
        name: brand.name,
        alternateName: "KotRemont",
        url: siteUrl,
        description: m.seo_home_description(),
        image: getSocialImageUrl(),
        logo: `${siteUrl}/logo.svg`,
        telephone: businessPhone,
        areaServed: {
          "@type": "City",
          name: brand.city,
          alternateName: "Antalya",
          containedInPlace: {"@type": "Country", name: brand.country, alternateName: ["Türkiye", "Turkey"]},
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: businessPhone,
          url: contact.whatsapp,
          availableLanguage: "Russian",
        },
        sameAs: [contact.instagram, contact.telegram],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: brand.name,
        inLanguage: inLanguageByLocale[locale] ?? locale,
        publisher: {"@id": businessId},
      },
    ],
  };
}
