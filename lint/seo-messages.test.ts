import {mkdtempSync, mkdirSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {describe, expect, it} from "vite-plus/test";
import {seoDescriptionKeys, seoTitleKeys, validateCatalogs} from "./seo-messages.js";

function makeTempProject(localeOverrides: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "kotremont-seo-lint-"));
  mkdirSync(join(dir, "project.inlang"), {recursive: true});
  mkdirSync(join(dir, "messages"), {recursive: true});
  writeFileSync(join(dir, "project.inlang/settings.json"), JSON.stringify({locales: ["en"]}));
  const catalog: Record<string, string> = {};
  seoTitleKeys.forEach((key, index) => {
    catalog[key] = `Unique SEO title ${index} — Kot Remont`;
  });
  for (const key of seoDescriptionKeys) {
    catalog[key] = "Concise factual description for Antalya renovation services.";
  }
  Object.assign(catalog, localeOverrides);
  writeFileSync(join(dir, "messages/en.json"), JSON.stringify(catalog));
  return dir;
}

describe("seo/catalog-limits plugin", () => {
  it("passes for valid titles and descriptions", () => {
    const dir = makeTempProject({});
    try {
      expect(validateCatalogs(dir)).toEqual([]);
    } finally {
      rmSync(dir, {recursive: true, force: true});
    }
  });

  it("reports overlong titles, duplicate titles, and overlong descriptions", () => {
    const dir = makeTempProject({
      seo_home_title: "A".repeat(61),
      seo_about_title: "Unique SEO title 1 — Kot Remont",
      seo_home_description: "D".repeat(161),
    });
    try {
      expect(validateCatalogs(dir)).toEqual([
        {messageId: "titleTooLong", data: {locale: "en", key: "seo_home_title", length: 61, max: 60}},
        {messageId: "duplicateTitle", data: {locale: "en", key: "seo_about_title", duplicate: "seo_services_title"}},
        {messageId: "descriptionTooLong", data: {locale: "en", key: "seo_home_description", length: 161, max: 160}},
      ]);
    } finally {
      rmSync(dir, {recursive: true, force: true});
    }
  });
});
