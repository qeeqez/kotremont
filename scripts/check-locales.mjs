// Guards that every locale code stays consistent across the repo.
// Run: bun run check:locales (or: node scripts/check-locales.mjs)
// Fails when settings.json, message files, SEO maps, language names,
// footer switcher, og images, sitemap routes, or blog redirects disagree
// on the locale set. See openspec/changes/seo-locale-codes.
import {readdirSync, readFileSync, existsSync} from "node:fs";
import {join} from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");
const failures = [];
const check = (name, ok, detail = "") => {
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
  else console.log(`ok: ${name}`);
};

const settings = JSON.parse(read("project.inlang/settings.json"));
const locales = settings.locales;
check("settings has 24 locales with ru base", locales.length === 24 && settings.baseLocale === "ru");

const messageFiles = readdirSync(join(root, "messages")).filter((file) => file.endsWith(".json"));
check(
  "message files match locales",
  messageFiles.length === locales.length && locales.every((code) => existsSync(join(root, "messages", `${code}.json`)))
);
const baseKeys = Object.keys(JSON.parse(read("messages/ru.json")));
const seoTitleKeys = [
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
const seoDescriptionKeys = [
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
let titleLengthOk = true;
let titleUniqueOk = true;
let descriptionLengthOk = true;
for (const code of locales) {
  const catalogForLocale = JSON.parse(read(`messages/${code}.json`));
  const keys = Object.keys(catalogForLocale);
  const missing = baseKeys.filter((key) => !keys.includes(key));
  if (missing.length > 0) check(`${code}.json complete`, false, `missing ${missing.join(", ")}`);

  const seenTitles = new Map();
  for (const key of seoTitleKeys) {
    const value = String(catalogForLocale[key] ?? "");
    if (value.length > 60) {
      titleLengthOk = false;
      check(`${code}.${key} <= 60 chars`, false, `${value.length} chars`);
    }
    if (seenTitles.has(value)) {
      titleUniqueOk = false;
      check(`${code}.${key} unique title`, false, `duplicates ${seenTitles.get(value)}`);
    } else {
      seenTitles.set(value, key);
    }
  }
  for (const key of seoDescriptionKeys) {
    const value = String(catalogForLocale[key] ?? "");
    if (value.length > 160) {
      descriptionLengthOk = false;
      check(`${code}.${key} <= 160 chars`, false, `${value.length} chars`);
    }
  }
}
console.log("ok: message catalogs complete");
if (titleLengthOk) console.log("ok: all SEO titles <= 60 chars");
if (titleUniqueOk) console.log("ok: all SEO titles unique per locale");
if (descriptionLengthOk) console.log("ok: all SEO meta descriptions <= 160 chars");

const blockKeys = (source, name) => {
  const match = source.match(new RegExp(`const ${name}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\};`));
  if (!match) {
    check(`${name} found`, false);
    return [];
  }
  return [...match[1].matchAll(/^\s*(\w+):/gm)].map(([, key]) => key);
};

const seo = read("src/lib/seo.ts");
const structured = read("src/lib/seo-structured.ts");
const identifiers = read("src/config/identifiers.ts");
const switcher = read("src/components/layout/LanguageSwitcher.tsx");

const ogKeys = blockKeys(seo, "ogLocaleByLocale");
check("ogLocaleByLocale covers all locales", ogKeys.length === locales.length && locales.every((code) => ogKeys.includes(code)));
const ogEntries = Object.fromEntries([...seo.matchAll(/^\s*(\w+): "([A-Za-z_]+)",?$/gm)].map(([, code, value]) => [code, value]));
for (const code of ogKeys) {
  if (!/^[a-z]{2,3}_[A-Z]{2}$/.test(ogEntries[code] ?? "")) check("og:locale format", false, `${code}=${ogEntries[code]}`);
}
check("ogLocaleByLocale uses tk_TM and nb_NO", ogEntries.tk === "tk_TM" && ogEntries.no === "nb_NO");
console.log("ok: og:locale values are language_TERRITORY");

const inLangKeys = blockKeys(structured, "inLanguageByLocale");
check("inLanguageByLocale covers all locales", inLangKeys.length === locales.length && locales.every((code) => inLangKeys.includes(code)));
const inLangEntries = Object.fromEntries(
  [...structured.matchAll(/^\s*(\w+): "([A-Za-z-]+)",?$/gm)].map(([, code, value]) => [code, value])
);
for (const code of inLangKeys) {
  const expected = code === "no" ? "nb" : code;
  if (!/^[a-z]{2,3}$/.test(inLangEntries[code] ?? "") || inLangEntries[code] !== expected) {
    check("inLanguage language-only BCP-47", false, `${code}=${inLangEntries[code]} (expected ${expected})`);
  }
}
console.log("ok: inLanguage values are valid language-only BCP-47 tags");

const namesKeys = blockKeys(identifiers, "languageEnglishNames");
check("languageEnglishNames covers all locales", namesKeys.length === locales.length && locales.every((code) => namesKeys.includes(code)));

const switcherMissing = locales.filter((code) => !new RegExp(`^\\s*${code}: \\(\\) =>`, "m").test(switcher));
check("Switcher languageName covers all locales", switcherMissing.length === 0, switcherMissing.join(", "));
const catalog = JSON.parse(read("messages/ru.json"));
const catalogMissing = locales.filter((code) => !catalog[`language_name_${code}`]);
check("language_name_* keys exist", catalogMissing.length === 0, catalogMissing.join(", "));

const staleOgFiles = readdirSync(join(root, "public")).filter((file) => file.startsWith("og-image-"));
check("no stale static og-image-* files in public/", staleOgFiles.length === 0, staleOgFiles.join(", "));
const viteConfig = read("vite.config.ts");
check(
  "dynamic OG route and prerender config present",
  existsSync(join(root, "src/routes/og/$.ts")) && viteConfig.includes("ogPrerenderPages") && viteConfig.includes("ogPagePaths")
);

const settingsBase = settings.baseLocale;
const sitemapOk =
  locales.every((code) => existsSync(join(root, "src", "routes", `sitemap-${code}[.]xml.ts`))) &&
  locales.every((code) => {
    const body = read(`src/routes/sitemap-${code}[.]xml.ts`);
    // The base locale route intentionally renders via the baseLocale
    // constant so it follows a future base change; the rest use literals.
    return code === settingsBase
      ? body.includes("renderLocaleSitemap(baseLocale)") || body.includes(`renderLocaleSitemap("${code}")`)
      : body.includes(`renderLocaleSitemap("${code}")`);
  });
check("sitemap routes cover all locales with matching arg", sitemapOk);

const redirects = read("public/_redirects");
const expectedRedirectTarget = (code) => (code === settingsBase ? "/" : `/${code}`);
const missingRedirects = locales.filter((code) => {
  const target = expectedRedirectTarget(code);
  return !redirects.includes(`/${code}/blog ${target} 308`) || !redirects.includes(`/${code}/blog/ ${target} 308`);
});
check("blog redirects cover all locales without trailing slash", missingRedirects.length === 0, missingRedirects.join(", "));
check("root blog redirects present", redirects.includes("/blog / 308") && redirects.includes("/blog/ / 308"));

if (failures.length > 0) {
  console.error(`\n${failures.length} locale check(s) failed:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log("\nlocale checks: all green");
