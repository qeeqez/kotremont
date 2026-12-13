import {readdir, readFile, rm, writeFile} from "node:fs/promises";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const defaultClientDir = join(projectRoot, ".cloudflare/output/v1/workers/default/assets");

async function walkHtmlFiles(dir) {
  const entries = await readdir(dir, {withFileTypes: true});
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "assets" || entry.name === ".vite") return [];
        return walkHtmlFiles(fullPath);
      }
      return entry.name.endsWith(".html") ? [fullPath] : [];
    })
  );
  return nested.flat();
}

async function readLocaleChunks(outputDir) {
  const settings = JSON.parse(await readFile(join(projectRoot, "project.inlang/settings.json"), "utf8"));
  const manifestDir = join(outputDir, ".vite");
  const manifestPath = join(manifestDir, "manifest.json");
  const chunks = new Map();
  try {
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    for (const locale of settings.locales) {
      const entry = manifest[`src/paraglide/messages/${locale}.js`];
      if (entry?.file) chunks.set(locale, "/" + entry.file.replace(/^\/+/, ""));
    }
    await rm(manifestDir, {recursive: true, force: true});
  } catch {
    // Manifest absent; skip locale modulepreload injection.
  }
  return chunks;
}

export async function optimizeStaticHtml(clientDir = defaultClientDir) {
  const outputDir = resolve(clientDir);
  const cssCache = new Map();
  const localeChunks = await readLocaleChunks(outputDir);
  const htmlFiles = await walkHtmlFiles(outputDir);

  async function readCss(href) {
    const cleanPath = href.replace(/^\/+/, "");
    if (!cssCache.has(cleanPath)) {
      const css = await readFile(join(outputDir, cleanPath), "utf8");
      cssCache.set(cleanPath, css.replace(/<\/style/gi, "<\\/style"));
    }
    return cssCache.get(cleanPath);
  }

  for (const htmlPath of htmlFiles) {
    let html = await readFile(htmlPath, "utf8");
    const stylesheetMatches = [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](\/assets\/[^"']+\.css)["'][^>]*\/?>/gi)];
    for (const [tag, href] of stylesheetMatches) {
      const css = await readCss(href);
      html = html.replace(tag, `<style>${css}</style>`);
    }
    const langMatch = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i);
    const localeHref = langMatch ? localeChunks.get(langMatch[1]) : undefined;
    if (localeHref && !html.includes(localeHref)) {
      html = html.replace(/<\/head>/i, `<link rel="modulepreload" href="${localeHref}" fetchPriority="low"/></head>`);
    }
    await writeFile(htmlPath, html);
  }
}
