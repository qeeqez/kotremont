import {iconPath} from "@/config/brand";
import {brand, contact, getHomeFaqItems} from "@/config/content";
import {getServiceSummaries} from "@/config/service-summaries";
import {m} from "@/paraglide/messages.js";
import {getLocale, locales} from "@/paraglide/runtime.js";
import {localizedAbsoluteUrl, siteUrl} from "@/lib/seo";
import {getAntalyaAreaServed} from "@/lib/seo-areas";
import {sitemapDates} from "@/lib/sitemap-dates";

const inLanguageByLocale: Record<string, string> = {
  ru: "ru",
  tr: "tr",
  en: "en",
  uk: "uk",
  kk: "kk",
  ky: "ky",
  hy: "hy",
  az: "az",
  uz: "uz",
  tg: "tg",
  ar: "ar",
  fa: "fa",
  de: "de",
  be: "be",
  ka: "ka",
  tk: "tk",
  lt: "lt",
  no: "nb",
  sv: "sv",
  da: "da",
  fi: "fi",
  nl: "nl",
  pl: "pl",
  zh: "zh",
};

export function getInLanguage(locale: (typeof locales)[number] = getLocale()) {
  return inLanguageByLocale[locale] ?? locale;
}

const businessPhone = contact.telephone.slice(4);
export const businessId = `${siteUrl}/#business`;

function getOfferCatalog(locale: (typeof locales)[number]) {
  return {
    "@type": "OfferCatalog",
    name: m.services_catalog_title(),
    itemListElement: getServiceSummaries().map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.shortTitle,
        description: service.description,
        url: localizedAbsoluteUrl("/services/" + service.slug, locale),
      },
    })),
  };
}

type ServiceStructuredDataInput = {
  slug: string;
  title?: string;
  shortTitle: string;
  description: string;
  questions: readonly {question: string; answer: string}[];
};

export function getServiceStructuredData(service: ServiceStructuredDataInput, locale: (typeof locales)[number] = getLocale()) {
  const path = "/services/" + service.slug;
  const canonical = localizedAbsoluteUrl(path, locale);
  const inLanguage = getInLanguage(locale);
  const summary = getServiceSummaries().find((item) => item.slug === service.slug);
  const image = summary ? `${siteUrl}${summary.illustrationSrc}` : undefined;
  const page = createWebPageNode({
    type: "WebPage",
    path,
    name: service.title ?? service.shortTitle,
    description: service.description,
    locale,
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {...page, mainEntity: {"@id": `${canonical}#service`}},
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: service.title ?? service.shortTitle,
        serviceType: service.shortTitle,
        description: service.description,
        ...(image ? {image} : {}),
        url: canonical,
        inLanguage,
        provider: {"@id": businessId},
        areaServed: getAntalyaAreaServed(),
      },
      // Google retired FAQ rich results in May 2026; retained for AEO/LLM extraction.
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        inLanguage,
        mainEntity: service.questions.map(({question, answer}) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {"@type": "Answer", text: answer},
        })),
      },
    ],
  };
}

export function getBusinessStructuredData() {
  const locale = getLocale();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "Organization"],
        "@id": businessId,
        name: brand.name,
        alternateName: ["Kot Remont", "KotRemont"],
        url: `${siteUrl}/`,
        description: m.seo_home_description(),
        image: [
          `${siteUrl}/services-media/renovation-hero.webp`,
          `${siteUrl}/services-media/finished-bathroom.webp`,
          `${siteUrl}/services-media/fitted-kitchen.webp`,
        ],
        logo: {"@type": "ImageObject", url: `${siteUrl}${iconPath}`, width: 512, height: 512},
        telephone: businessPhone,
        areaServed: getAntalyaAreaServed(),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: businessPhone,
          url: contact.whatsapp,
          areaServed: {"@type": "AdministrativeArea", name: "Antalya Province"},
          availableLanguage: ["Russian", "English", "Turkish"],
        },
        address: {"@type": "PostalAddress", ...contact.postalAddress},
        geo: {"@type": "GeoCoordinates", latitude: 36.8525, longitude: 30.611},
        hasMap: contact.googleMapsCid,
        hasOfferCatalog: getOfferCatalog(locale),
        sameAs: [contact.instagram, contact.telegram, contact.googleMapsCid],
      },
    ],
  };
}

export function getWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: brand.name,
    alternateName: ["Kot Remont", "KotRemont"],
    inLanguage: "ru",
    publisher: {"@id": businessId},
  };
}

export function getHomeFaqStructuredData(locale: (typeof locales)[number] = getLocale()) {
  const canonical = localizedAbsoluteUrl("/", locale);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    inLanguage: getInLanguage(locale),
    mainEntity: getHomeFaqItems().map(({question, answer}) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {"@type": "Answer", text: answer},
    })),
  };
}

type WebPageStructuredDataInput = {
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
  locale: (typeof locales)[number];
};

function createWebPageNode({type, path, name, description, locale}: WebPageStructuredDataInput) {
  const canonical = localizedAbsoluteUrl(path, locale);
  const dateModified = sitemapDates[`${locale}:${path}`];
  return {
    "@type": type,
    "@id": `${canonical}#webpage`,
    url: canonical,
    name,
    description,
    inLanguage: getInLanguage(locale),
    ...(dateModified ? {dateModified} : {}),
    publisher: {"@id": businessId},
    mainEntity: {"@id": businessId},
  };
}

export function getHomePageStructuredData(locale: (typeof locales)[number] = getLocale()) {
  const {mainEntity: _m, ...node} = createWebPageNode({
    type: "WebPage",
    path: "/",
    name: m.seo_home_title(),
    description: m.seo_home_description(),
    locale,
  });
  return {"@context": "https://schema.org", ...node, about: {"@id": businessId}};
}

export const getAboutPageStructuredData = (locale: (typeof locales)[number] = getLocale()) => ({
  "@context": "https://schema.org",
  ...createWebPageNode({type: "AboutPage", path: "/about", name: m.about_intro_title(), description: m.seo_about_description(), locale}),
});

export const getContactPageStructuredData = (locale: (typeof locales)[number] = getLocale()) => ({
  "@context": "https://schema.org",
  ...createWebPageNode({
    type: "ContactPage",
    path: "/contact",
    name: m.contact_intro_title(),
    description: m.seo_contact_description(),
    locale,
  }),
});

export const getReviewsPageStructuredData = (locale: (typeof locales)[number] = getLocale()) => ({
  "@context": "https://schema.org",
  ...createWebPageNode({
    type: "CollectionPage",
    path: "/reviews",
    name: m.reviews_intro_title(),
    description: m.seo_reviews_description(),
    locale,
  }),
});

export function getServicesPageStructuredData(locale: (typeof locales)[number] = getLocale()) {
  const listId = `${localizedAbsoluteUrl("/services", locale)}#itemlist`;
  const page = createWebPageNode({
    type: "CollectionPage",
    path: "/services",
    name: m.services_intro_title(),
    description: m.seo_services_description(),
    locale,
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {...page, mainEntity: {"@id": listId}},
      {
        "@type": "ItemList",
        "@id": listId,
        name: m.services_catalog_title(),
        itemListElement: getServiceSummaries().map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.shortTitle,
          url: localizedAbsoluteUrl("/services/" + service.slug, locale),
        })),
      },
    ],
  };
}
