// Computes content-aware per-route, per-locale sitemap <lastmod> dates from git history.
// Only rendered messages/{locale}.json keys and the contact block in src/config/content.ts are tracked.
import {execFileSync} from "node:child_process";
import {existsSync, readFileSync} from "node:fs";
import {join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const defaultRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const validDatePattern = /^\d{4}-\d{2}-\d{2}$/;
const {GIT_DIR: _gitDir, GIT_WORK_TREE: _gitWorkTree, GIT_INDEX_FILE: _gitIndex, GIT_COMMON_DIR: _gitCommon, ...cleanEnv} = process.env;
const gitEnv = {...cleanEnv, TZ: "UTC"};

export const routeContentFiles = {
  "/": ["src/config/content.ts"],
  "/about": ["src/config/content.ts"],
  "/contact": ["src/config/content.ts"],
};

const homeExactKeys = new Set([
  "close_dialog",
  "service_detail_works",
  "service_whatsapp_template",
  "seo_og_image_alt",
  "brand_city",
  "brand_country",
  "company_term_materials_title",
  "company_term_visit_title",
  "company_term_warranty_title",
  "contact_whatsapp_cta",
  "contact_call_label",
  "contact_messenger_description",
  "contact_quote_message",
  "contact_quote_title",
  "contact_quote_hint",
]);

const homePrefixes = ["home_", "popular_task", "seo_home_", "contact_banner_"];
const aboutPrefixes = ["about_", "property_", "company_term_", "service_area_exclusivity_", "seo_about_"];
const servicesPrefixes = ["services_", "popular_task", "seo_services_"];
const reviewsPrefixes = ["reviews_intro_", "review_", "seo_reviews_", "contact_banner_"];
const reviewsExactKeys = new Set(["contact_whatsapp_cta", "contact_call_label", "contact_messenger_description", "contact_quote_message"]);
const contactPrefixes = ["contact_intro_", "contact_quote_", "service_area_exclusivity_", "seo_contact_"];
const contactExactKeys = new Set([
  "contact_channels_title",
  "contact_note",
  "contact_call_label",
  "contact_messenger_description",
  "contact_whatsapp_cta",
]);

function slugKeyPrefix(slug) {
  return slug === "odor-removal" ? "service_odor_" : `service_${slug}_`;
}

function matchesAny(key, prefixes, exact = new Set()) {
  if (exact.has(key)) return true;
  return prefixes.some((prefix) => key.startsWith(prefix));
}

function isServiceSummaryKey(key, servicePrefixes) {
  return servicePrefixes.some((prefix) => key === `${prefix}title` || key === `${prefix}short` || key === `${prefix}description`);
}

export function buildRouteKeyMatchers(serviceSlugs, featuredReviewIds) {
  const servicePrefixes = serviceSlugs.map(slugKeyPrefix);
  const featuredReviewKeys = new Set(featuredReviewIds.flatMap((id) => [`review_${id}_subject`, `review_${id}_text`]));
  const matchers = {
    "/": (key) => matchesAny(key, homePrefixes, homeExactKeys) || featuredReviewKeys.has(key) || isServiceSummaryKey(key, servicePrefixes),
    "/about": (key) => matchesAny(key, aboutPrefixes),
    "/services": (key) => matchesAny(key, servicesPrefixes) || isServiceSummaryKey(key, servicePrefixes),
    "/reviews": (key) => matchesAny(key, reviewsPrefixes, reviewsExactKeys),
    "/contact": (key) => matchesAny(key, contactPrefixes, contactExactKeys),
  };
  for (const slug of serviceSlugs) {
    const prefix = slugKeyPrefix(slug);
    matchers[`/services/${slug}`] = (key) =>
      key.startsWith(prefix) || key.startsWith("service_detail_") || key === "service_whatsapp_template";
  }
  return matchers;
}

function parseListExport(source, name) {
  const match = source.match(new RegExp(`export const ${name} = \\[([^\\]]+)\\]`));
  return match ? [...match[1].matchAll(/"([^"]+)"/g)].map(([, value]) => value) : [];
}

function readProjectMetadata(rootDir) {
  const settings = JSON.parse(readFileSync(join(rootDir, "project.inlang/settings.json"), "utf8"));
  const identifiersPath = join(rootDir, "src/config/identifiers.ts");
  const identifiersSource = existsSync(identifiersPath) ? readFileSync(identifiersPath, "utf8") : "";
  return {
    locales: settings.locales,
    serviceSlugs: parseListExport(identifiersSource, "serviceSlugs"),
    featuredReviewIds: parseListExport(identifiersSource, "featuredReviewIds"),
  };
}

function isGitAvailable(rootDir) {
  try {
    const out = execFileSync("git", ["rev-parse", "--is-inside-work-tree"], {
      cwd: rootDir,
      encoding: "utf8",
      env: gitEnv,
      stdio: ["ignore", "pipe", "ignore"],
    });
    return out.trim() === "true";
  } catch {
    return false;
  }
}

function appendCommitLine(byFile, line, current) {
  if (!current || line.length === 0) return;
  const list = byFile.get(line);
  if (list) list.push(current);
  else byFile.set(line, [current]);
}

function readCommitLog(rootDir, ref, pathspec) {
  try {
    const output = execFileSync("git", ["log", ref, "--format=__C__%H%x00%cs", "--name-only", "--", pathspec], {
      cwd: rootDir,
      encoding: "utf8",
      env: gitEnv,
      stdio: ["ignore", "pipe", "ignore"],
    });
    const byFile = new Map();
    let current = null;
    for (const line of output.split("\n")) {
      if (line.startsWith("__C__")) {
        const [hash, date] = line.slice(5).split("\0");
        current = validDatePattern.test(date) ? {hash, date} : null;
      } else {
        appendCommitLine(byFile, line, current);
      }
    }
    return byFile;
  } catch {
    return new Map();
  }
}

function readGitBlobs(rootDir, specs) {
  const blobs = new Map();
  if (specs.length === 0) return blobs;
  const output = execFileSync("git", ["cat-file", "--batch"], {
    cwd: rootDir,
    env: gitEnv,
    input: `${specs.join("\n")}\n`,
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["pipe", "pipe", "ignore"],
  });
  let offset = 0;
  for (const spec of specs) {
    const newline = output.indexOf(10, offset);
    if (newline < 0) break;
    const header = output.subarray(offset, newline).toString("utf8");
    offset = newline + 1;
    if (header.endsWith(" missing")) continue;
    const size = Number(header.split(" ")[2]);
    blobs.set(spec, output.subarray(offset, offset + size).toString("utf8"));
    offset += size + 1;
  }
  return blobs;
}

function parseJsonObject(raw) {
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function computeKeyDates(commits, file, blobs) {
  const keyDates = new Map();
  for (let i = 0; i < commits.length; i++) {
    const curr = parseJsonObject(blobs.get(`${commits[i].hash}:${file}`));
    const prev = i + 1 < commits.length ? parseJsonObject(blobs.get(`${commits[i + 1].hash}:${file}`)) : {};
    const keys = new Set([...Object.keys(curr), ...Object.keys(prev)]);
    for (const key of keys) {
      if (key === "$schema" || keyDates.has(key)) continue;
      if (curr[key] !== prev[key]) keyDates.set(key, commits[i].date);
    }
  }
  return keyDates;
}

function extractContactBlock(source) {
  return source?.match(/export const contact = \{[\s\S]*?\n\};/)?.[0] ?? "";
}

function computeContactBlockDate(rootDir, ref) {
  const file = "src/config/content.ts";
  const commits = readCommitLog(rootDir, ref, file).get(file) ?? [];
  if (commits.length === 0) return undefined;
  const specs = commits.map((commit) => `${commit.hash}:${file}`);
  const blobs = readGitBlobs(rootDir, specs);
  for (let i = 0; i < commits.length; i++) {
    const curr = extractContactBlock(blobs.get(specs[i]));
    const prev = i + 1 < commits.length ? extractContactBlock(blobs.get(specs[i + 1])) : "";
    if (curr !== prev) return commits[i].date;
  }
  return undefined;
}

function maxDate(a, b) {
  if (!a) return b;
  if (!b) return a;
  return b > a ? b : a;
}

function computeLocaleRouteDate(keyDates, matcher, baseDate) {
  let latest = baseDate;
  for (const [key, date] of keyDates) {
    if (matcher(key)) latest = maxDate(latest, date);
  }
  return latest;
}

function collectJsonSpecs(messageCommits) {
  const specs = [];
  for (const [file, commits] of messageCommits) {
    if (!file.endsWith(".json")) continue;
    for (const commit of commits) specs.push(`${commit.hash}:${file}`);
  }
  return specs;
}

function assignLocaleRoutes(entries, locale, routeContext) {
  const {keyDates, matchers, contactDate} = routeContext;
  for (const [route, matcher] of Object.entries(matchers)) {
    const baseDate = routeContentFiles[route]?.includes("src/config/content.ts") ? contactDate : undefined;
    const latest = computeLocaleRouteDate(keyDates, matcher, baseDate);
    if (latest) entries[`${locale}:${route}`] = latest;
  }
}

export function buildSitemapDates({rootDir = defaultRoot, ref = "HEAD"} = {}) {
  if (!isGitAvailable(rootDir)) return {};
  const {locales, serviceSlugs, featuredReviewIds} = readProjectMetadata(rootDir);
  const matchers = buildRouteKeyMatchers(serviceSlugs, featuredReviewIds);
  const messageCommits = readCommitLog(rootDir, ref, "messages/");
  const blobs = readGitBlobs(rootDir, collectJsonSpecs(messageCommits));
  const contactDate = computeContactBlockDate(rootDir, ref);
  const entries = {};
  for (const locale of locales) {
    const file = `messages/${locale}.json`;
    const keyDates = computeKeyDates(messageCommits.get(file) ?? [], file, blobs);
    assignLocaleRoutes(entries, locale, {keyDates, matchers, contactDate});
  }
  return entries;
}
