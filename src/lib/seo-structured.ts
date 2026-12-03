import {brand, contact} from "@/config/content";
import {m} from "@/paraglide/messages.js";
import {getLocale, locales} from "@/paraglide/runtime.js";
import {getSocialImageUrl, localizedAbsoluteUrl, siteUrl} from "@/lib/seo";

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

export function getInLanguage(locale: (typeof locales)[number] = getLocale()) {
  return inLanguageByLocale[locale] ?? locale;
}

const businessPhone = contact.telephone.slice(4);
export const businessId = `${siteUrl}/#business`;

const availableLanguages = [
  "Russian",
  "Turkish",
  "English",
  "Ukrainian",
  "Kazakh",
  "Kyrgyz",
  "Armenian",
  "Azerbaijani",
  "Uzbek",
  "Tajik",
  "Arabic",
  "Persian",
  "German",
  "Belarusian",
  "Georgian",
  "Turkmen",
  "Lithuanian",
  "Norwegian",
  "Swedish",
  "Danish",
  "Finnish",
  "Dutch",
  "Polish",
  "Chinese",
];

type ServiceStructuredDataInput = {
  slug: string;
  shortTitle: string;
  description: string;
  questions: readonly {question: string; answer: string}[];
};

export function getServiceStructuredData(service: ServiceStructuredDataInput, locale: (typeof locales)[number] = getLocale()) {
  const canonical = localizedAbsoluteUrl("/services/" + service.slug, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        serviceType: service.shortTitle,
        description: service.description,
        url: canonical,
        inLanguage: getInLanguage(locale),
        provider: {"@id": businessId},
        areaServed: {
          "@type": "City",
          name: "Antalya",
          containedInPlace: {"@type": "Country", name: "Türkiye", alternateName: ["Turkey"]},
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        inLanguage: getInLanguage(locale),
        mainEntity: service.questions.map(({question, answer}) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {"@type": "Answer", text: answer},
        })),
      },
    ],
  };
}

type ReviewStructuredDataInput = {
  id: string;
  subject?: string;
  text?: string;
  image?: {src: string};
};

export function getReviewsStructuredData(reviews: readonly ReviewStructuredDataInput[], locale: (typeof locales)[number] = getLocale()) {
  const canonical = localizedAbsoluteUrl("/reviews", locale);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${canonical}#reviews`,
    inLanguage: getInLanguage(locale),
    itemListElement: reviews
      .filter((review) => review.text || review.subject)
      .map((review, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Review",
          url: `${canonical}#review-${review.id}`,
          inLanguage: getInLanguage(locale),
          ...(review.subject ? {name: review.subject} : {}),
          ...(review.text ? {reviewBody: review.text} : {}),
          ...(review.image ? {image: `${siteUrl}${review.image.src}`} : {}),
          itemReviewed: {"@id": businessId},
        },
      })),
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
        alternateName: "KotRemont",
        url: siteUrl,
        description: m.seo_home_description(),
        image: getSocialImageUrl(),
        logo: [`${siteUrl}/logo.svg`, `${siteUrl}/icon.png`],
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
          availableLanguage: availableLanguages,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antalya",
          addressCountry: "TR",
        },
        sameAs: [contact.instagram, contact.telegram],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: brand.name,
        inLanguage: getInLanguage(locale),
        publisher: {"@id": businessId},
      },
    ],
  };
}
