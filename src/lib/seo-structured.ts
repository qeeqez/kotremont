import {iconPath} from "@/config/brand";
import {brand, contact, getHomeFaqItems} from "@/config/content";
import {getServiceSummaries} from "@/config/service-summaries";
import {m} from "@/paraglide/messages.js";
import {getLocale, locales} from "@/paraglide/runtime.js";
import {localizedAbsoluteUrl, siteUrl} from "@/lib/seo";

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

const turkeyCountry = {
  "@type": "Country",
  name: "Türkiye",
  alternateName: ["Turkey"],
};

const antalyaAreas = [
  "Konyaaltı",
  "Liman",
  "Hurma",
  "Sarısu",
  "Gürsu",
  "Altınkum",
  "Uncalı",
  "Lara",
  "Şirinyalı",
  "Güzeloba",
  "Muratpaşa",
  "Kepez",
  "Döşemealtı",
  "Kundu",
  "Belek",
  "Kemer",
] as const;

function getAntalyaAreaServed() {
  return [
    {
      "@type": "City",
      name: "Antalya",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Antalya Province",
        containedInPlace: turkeyCountry,
      },
    },
    ...antalyaAreas.map((name) => ({
      "@type": "Place",
      name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Antalya",
        containedInPlace: turkeyCountry,
      },
    })),
  ];
}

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
  shortTitle: string;
  description: string;
  questions: readonly {question: string; answer: string}[];
};

export function getServiceStructuredData(service: ServiceStructuredDataInput, locale: (typeof locales)[number] = getLocale()) {
  const canonical = localizedAbsoluteUrl("/services/" + service.slug, locale);
  const inLanguage = getInLanguage(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        serviceType: service.shortTitle,
        description: service.description,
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
        "@type": "HomeAndConstructionBusiness",
        "@id": businessId,
        name: brand.name,
        alternateName: ["Kot Remont", "KotRemont"],
        url: siteUrl,
        description: m.seo_home_description(),
        image: [
          `${siteUrl}/services-media/renovation-hero.webp`,
          `${siteUrl}/services-media/finished-bathroom.webp`,
          `${siteUrl}/services-media/fitted-kitchen.webp`,
        ],
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${iconPath}`,
          width: 512,
          height: 512,
        },
        telephone: businessPhone,
        areaServed: getAntalyaAreaServed(),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: businessPhone,
          url: contact.whatsapp,
          availableLanguage: ["Russian"],
        },
        address: {
          "@type": "PostalAddress",
          ...contact.postalAddress,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 36.8525,
          longitude: 30.611,
        },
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
