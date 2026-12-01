import {content} from "@/config/content";

export const siteUrl = "https://kotremont.com";
export const socialImageUrl = `${siteUrl}/og-image.png`;

type SeoMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function createSeoMetadata({title, description, path}: SeoMetadataOptions) {
  const canonicalUrl = new URL(path, siteUrl).toString();

  return {
    meta: [
      {title},
      {name: "description", content: description},
      {property: "og:site_name", content: "Кот Ремонт"},
      {property: "og:type", content: "website"},
      {property: "og:locale", content: "ru_RU"},
      {property: "og:title", content: title},
      {property: "og:description", content: description},
      {property: "og:url", content: canonicalUrl},
      {property: "og:image", content: socialImageUrl},
      {property: "og:image:width", content: "1200"},
      {property: "og:image:height", content: "630"},
      {property: "og:image:alt", content: "Кот Ремонт — ремонт квартир и домов в Анталии"},
      {name: "twitter:card", content: "summary_large_image"},
      {name: "twitter:title", content: title},
      {name: "twitter:description", content: description},
      {name: "twitter:image", content: socialImageUrl},
    ],
    links: [{rel: "canonical", href: canonicalUrl}],
  };
}

const homeDescription =
  "Ремонт квартир, домов и офисов в Анталии: отделка, электрика, сантехника и остекление. Русскоговорящая команда, гарантия до 24 месяцев.";

export const homeSeo = createSeoMetadata({
  title: "Ремонт квартир и домов в Анталии — Кот Ремонт",
  description: homeDescription,
  path: "/",
});

const businessPhone = content.brand.contact.phone.replace(/[^\d+]/g, "");
const businessId = `${siteUrl}/#business`;

export const businessStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: content.brand.name,
      alternateName: "KotRemont",
      url: siteUrl,
      description: homeDescription,
      image: socialImageUrl,
      logo: `${siteUrl}/logo.svg`,
      telephone: businessPhone,
      email: content.brand.contact.email,
      areaServed: {
        "@type": "City",
        name: "Antalya",
        containedInPlace: {"@type": "Country", name: "Turkey"},
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: businessPhone,
        email: content.brand.contact.email,
        availableLanguage: "Russian",
      },
      sameAs: [content.brand.contact.instagram, content.brand.contact.telegram],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: content.brand.name,
      inLanguage: "ru-RU",
      publisher: {"@id": businessId},
    },
  ],
};
