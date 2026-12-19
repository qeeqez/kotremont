import {brand} from "@/config/content";
import {getServiceSummaries} from "@/config/service-summaries";
import {m} from "@/paraglide/messages.js";

export type OgPageData =
  | {
      kind: "home";
      brandName: string;
      locationLabel: string;
      headlinePrefix: string;
      headlineAccent: string;
    }
  | {
      kind: "interior";
      brandName: string;
      locationLabel: string;
      eyebrow?: string;
      title: string;
      description: string;
    };

function baseIdentity() {
  return {
    brandName: brand.name,
    locationLabel: `${brand.city}, ${brand.country}`,
  };
}

const staticPages: Record<string, () => OgPageData> = {
  "index.png": () => ({
    kind: "home",
    ...baseIdentity(),
    headlinePrefix: m.home_hero_title_prefix(),
    headlineAccent: m.home_hero_title_accent(),
  }),
  "services.png": () => ({
    kind: "interior",
    ...baseIdentity(),
    title: m.services_intro_title(),
    description: m.seo_services_description(),
  }),
  "about.png": () => ({
    kind: "interior",
    ...baseIdentity(),
    title: m.about_intro_title(),
    description: m.seo_about_description(),
  }),
  "reviews.png": () => ({
    kind: "interior",
    ...baseIdentity(),
    title: m.reviews_intro_title(),
    description: m.seo_reviews_description(),
  }),
  "contact.png": () => ({
    kind: "interior",
    ...baseIdentity(),
    title: m.contact_intro_title(),
    description: m.seo_contact_description(),
  }),
};

export function resolveOgPage(splat: string): OgPageData | undefined {
  const key = splat.replace(/^\/+|\/+$/g, "");
  const staticBuilder = staticPages[key];
  if (staticBuilder) return staticBuilder();
  if (!key.startsWith("services/") || !key.endsWith(".png")) return undefined;
  const slug = key.slice("services/".length, -".png".length);
  const service = getServiceSummaries().find((item) => item.slug === slug);
  if (!service) return undefined;
  return {
    kind: "interior",
    ...baseIdentity(),
    eyebrow: m.nav_services(),
    title: service.title,
    description: service.description,
  };
}
