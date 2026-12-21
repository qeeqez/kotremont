import {readFileSync} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {definePlugin, defineRule} from "vite-plus/lint/plugins";
import {indexnowKey, sitemapDateSources, structuredData} from "./seo-structured-data.js";

const MAX_TITLE_LENGTH = 60;
const MAX_DESCRIPTION_LENGTH = 160;
const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export const seoTitleKeys = [
  "seo_home_title",
  "seo_services_title",
  "seo_about_title",
  "seo_reviews_title",
  "seo_contact_title",
  "service_interior_search",
  "service_exterior_search",
  "service_fabrication_search",
  "service_handyman_search",
  "service_odor_search",
];

export const seoDescriptionKeys = [
  "seo_home_description",
  "seo_services_description",
  "seo_about_description",
  "seo_reviews_description",
  "seo_contact_description",
  "service_interior_description",
  "service_exterior_description",
  "service_fabrication_description",
  "service_handyman_description",
  "service_odor_description",
];

function checkLocaleCatalog(locale, catalog) {
  const issues = [];
  const seenTitles = new Map();
  for (const key of seoTitleKeys) {
    const value = String(catalog[key] ?? "");
    if (value.length > MAX_TITLE_LENGTH) {
      issues.push({messageId: "titleTooLong", data: {locale, key, length: value.length, max: MAX_TITLE_LENGTH}});
    }
    const duplicate = seenTitles.get(value);
    if (duplicate) {
      issues.push({messageId: "duplicateTitle", data: {locale, key, duplicate}});
    } else {
      seenTitles.set(value, key);
    }
  }
  for (const key of seoDescriptionKeys) {
    const value = String(catalog[key] ?? "");
    if (value.length > MAX_DESCRIPTION_LENGTH) {
      issues.push({messageId: "descriptionTooLong", data: {locale, key, length: value.length, max: MAX_DESCRIPTION_LENGTH}});
    }
  }
  return issues;
}

export function validateCatalogs(rootDir = defaultRoot) {
  const settings = JSON.parse(readFileSync(join(rootDir, "project.inlang/settings.json"), "utf8"));
  const issues = [];
  for (const locale of settings.locales) {
    const catalog = JSON.parse(readFileSync(join(rootDir, "messages", `${locale}.json`), "utf8"));
    issues.push(...checkLocaleCatalog(locale, catalog));
  }
  return issues;
}

const catalogLimits = defineRule({
  meta: {
    type: "problem",
    docs: {
      description: "Enforce SEO title length (<=60), uniqueness per locale, and meta description length (<=160) across message catalogs.",
    },
    messages: {
      titleTooLong: "{{locale}}.{{key}} is {{length}} chars (max {{max}}).",
      duplicateTitle: "{{locale}}.{{key}} duplicates title {{duplicate}}.",
      descriptionTooLong: "{{locale}}.{{key}} is {{length}} chars (max {{max}}).",
    },
  },
  create(context) {
    const normalized = context.filename.replaceAll("\\", "/");
    if (!normalized.endsWith("/src/lib/seo.ts")) return {};
    return {
      Program(node) {
        for (const issue of validateCatalogs()) {
          context.report({node, ...issue});
        }
      },
    };
  },
});

export default definePlugin({
  meta: {name: "seo"},
  rules: {
    "catalog-limits": catalogLimits,
    "structured-data": structuredData,
    "indexnow-key": indexnowKey,
    "sitemap-date-sources": sitemapDateSources,
  },
});
