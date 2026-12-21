// Submits changed or selected canonical URLs to IndexNow (Bing, Yandex, DuckDuckGo, Yep, Seznam, Naver).
// Run after building and deploying: vpr submit:indexnow [-- --dry-run] [-- --all] [-- --since YYYY-MM-DD] [-- --urls u1,u2]
import {execFileSync} from "node:child_process";
import {readdirSync, readFileSync} from "node:fs";
import {join} from "node:path";

const root = new URL("..", import.meta.url).pathname;
const publicDir = join(root, "public");
const assetsDir = join(root, ".cloudflare/output/v1/workers/default/assets");
const siteHost = "kotremont.com";
const siteOrigin = `https://${siteHost}`;
const indexNowEndpoint = "https://api.indexnow.org/indexnow";
const keyFilePattern = /^([0-9a-f]{32})\.txt$/;
const maxBatchSize = 10000;

function readIndexNowKey() {
  const matches = readdirSync(publicDir).filter((name) => keyFilePattern.test(name));
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 IndexNow key file in public/, found ${matches.length}.`);
  }
  const filename = matches[0];
  const expectedKey = filename.match(keyFilePattern)[1];
  const content = readFileSync(join(publicDir, filename), "utf8").trim();
  if (content !== expectedKey) {
    throw new Error(`IndexNow key file public/${filename} content does not match filename.`);
  }
  return expectedKey;
}

function parseSitemapUrls() {
  const files = readdirSync(assetsDir).filter((name) => /^sitemap-.+\.xml$/.test(name));
  if (files.length === 0) {
    throw new Error(`No built locale sitemaps found in ${assetsDir}. Run "vpr build" first.`);
  }
  const entries = [];
  for (const file of files) {
    const xml = readFileSync(join(assetsDir, file), "utf8");
    for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
      const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
      if (loc && loc.startsWith(siteOrigin)) entries.push({loc, lastmod});
    }
  }
  return entries;
}

function parseFlags(args) {
  /** @type {{dryRun: boolean; all: boolean; since?: string; urls?: string[]}} */
  const flags = {dryRun: false, all: false, since: undefined, urls: undefined};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--dry-run") flags.dryRun = true;
    else if (arg === "--all") flags.all = true;
    else if (arg === "--since") flags.since = args[++i];
    else if (arg === "--urls")
      flags.urls = args[++i]
        ?.split(",")
        .map((u) => u.trim())
        .filter(Boolean);
    else if (arg !== "--") throw new Error(`Unknown flag: ${arg}`);
  }
  if (flags.since && !/^\d{4}-\d{2}-\d{2}$/.test(flags.since)) {
    throw new Error(`Invalid --since date "${flags.since}" (expected YYYY-MM-DD).`);
  }
  return flags;
}

function parseSitemapDatesFile(source) {
  const map = new Map();
  for (const [, key, date] of source.matchAll(/"([^"]+:\S*)":\s*"(\d{4}-\d{2}-\d{2})"/g)) {
    map.set(key, date);
  }
  return map;
}

function readPreviousSitemapDates() {
  try {
    const prev = execFileSync("git", ["show", "HEAD:src/lib/sitemap-dates.ts"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return parseSitemapDatesFile(prev);
  } catch {
    return new Map();
  }
}

function localePathToUrl(key) {
  const sep = key.indexOf(":");
  const locale = key.slice(0, sep);
  const path = key.slice(sep + 1);
  if (locale === "ru") return `${siteOrigin}${path}`;
  return path === "/" ? `${siteOrigin}/${locale}` : `${siteOrigin}/${locale}${path}`;
}

function selectChangedUrls(entries) {
  const prevDates = readPreviousSitemapDates();
  const currentSource = readFileSync(join(root, "src/lib/sitemap-dates.ts"), "utf8");
  const currentDates = parseSitemapDatesFile(currentSource);
  const entrySet = new Set(entries.map((entry) => entry.loc));
  const changed = [];
  for (const [key, date] of currentDates) {
    if (prevDates.get(key) !== date) {
      const url = localePathToUrl(key);
      if (entrySet.has(url)) changed.push(url);
    }
  }
  if (changed.length > 0) return changed;
  const latest = entries.reduce((max, entry) => (entry.lastmod && entry.lastmod > max ? entry.lastmod : max), "");
  return latest ? entries.filter((entry) => entry.lastmod === latest).map((entry) => entry.loc) : [];
}

function selectUrls(flags, entries) {
  if (flags.urls) return [...new Set(flags.urls)];
  if (flags.all) return [...new Set(entries.map((entry) => entry.loc))];
  if (flags.since) return [...new Set(entries.filter((entry) => entry.lastmod && entry.lastmod >= flags.since).map((entry) => entry.loc))];
  return [...new Set(selectChangedUrls(entries))];
}

async function submitBatch(payload, dryRun) {
  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  const response = await fetch(indexNowEndpoint, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=utf-8"},
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`IndexNow submission failed (${response.status}): ${body}`);
  }
  console.log(`Submitted ${payload.urlList.length} URL(s) to IndexNow (HTTP ${response.status}).`);
}

async function main() {
  const flags = parseFlags(process.argv.slice(2));
  const key = readIndexNowKey();
  const entries = parseSitemapUrls();
  const urls = selectUrls(flags, entries);
  if (urls.length === 0) {
    console.log("No URLs selected for IndexNow submission.");
    return;
  }
  const keyLocation = `${siteOrigin}/${key}.txt`;
  for (let i = 0; i < urls.length; i += maxBatchSize) {
    const urlList = urls.slice(i, i + maxBatchSize);
    await submitBatch({host: siteHost, key, keyLocation, urlList}, flags.dryRun);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
