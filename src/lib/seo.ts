import {brand, contact} from "@/config/content";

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
      {property: "og:site_name", content: brand.name},
      {property: "og:type", content: "website"},
      {property: "og:locale", content: "ru_RU"},
      {property: "og:title", content: title},
      {property: "og:description", content: description},
      {property: "og:url", content: canonicalUrl},
      {property: "og:image", content: socialImageUrl},
      {property: "og:image:width", content: "1200"},
      {property: "og:image:height", content: "630"},
      {property: "og:image:alt", content: "Кот Ремонт — ремонт без хлопот в Анталии, Турция"},
      {name: "twitter:card", content: "summary_large_image"},
      {name: "twitter:title", content: title},
      {name: "twitter:description", content: description},
      {name: "twitter:image", content: socialImageUrl},
    ],
    links: [{rel: "canonical", href: canonicalUrl}],
  };
}

const homeDescription =
  "«Кот Ремонт» в Анталии (Турция). Косметический и капитальный ремонт квартир, вилл и коммерческих помещений. Русскоговорящие мастера, выезд и смета.";

export const homeSeo = createSeoMetadata({
  title: "Ремонт квартир и вилл в Анталии, Турция — Кот Ремонт",
  description: homeDescription,
  path: "/",
});

const businessPhone = contact.telephone.slice(4);
const businessId = `${siteUrl}/#business`;

export const businessStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: brand.name,
      alternateName: "KotRemont",
      url: siteUrl,
      description: homeDescription,
      image: socialImageUrl,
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
      inLanguage: "ru-RU",
      publisher: {"@id": businessId},
    },
  ],
};
