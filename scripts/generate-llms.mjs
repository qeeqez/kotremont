import {readFile, writeFile} from "node:fs/promises";
import {dirname, join, relative, resolve, sep} from "node:path";
import {fileURLToPath} from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Since the Cloudflare Vite plugin v2 migration, the build emits the
// publishable static site (prerendered pages + copied public/ files) to the
// v2 Build Output directory — not dist/client, which no longer exists.
const defaultClientDir = join(projectRoot, ".cloudflare/output/v1/workers/default/assets");

export async function generateLlmMarkdown(clientDir = defaultClientDir) {
  const outputDir = resolve(clientDir);
  const urls = await readSitemapUrls(new URL("https://kotremont.com/sitemap.xml"), outputDir);
  const pages = await Promise.all(urls.map((url) => writePage(outputDir, url)));
  const homepage = pages.find(({canonicalUrl}) => canonicalUrl.pathname === "/");
  if (!homepage) throw new Error("The rendered homepage is missing from sitemap.xml");

  const byLanguage = Map.groupBy(pages, ({lang}) => lang);
  const localized = [];
  for (const localePages of byLanguage.values()) {
    const home = localePages.reduce((left, right) =>
      left.canonicalUrl.pathname.length <= right.canonicalUrl.pathname.length ? left : right
    );
    const directory = resolve(outputDir, "." + home.canonicalUrl.pathname);
    assertInside(outputDir, directory);
    if (home === homepage) continue;
    await writeIndexes(directory, localePages, home);
    localized.push(markdownLink(home.title, new URL("llms.txt", home.canonicalUrl.href.replace(/\/$/, "") + "/").href));
  }
  const facts = await readBusinessFacts();
  await writeIndexes(outputDir, byLanguage.get(homepage.lang), {...homepage, localized, facts});
}

async function writePage(outputDir, canonicalUrl) {
  const routePath = decodeURIComponent(canonicalUrl.pathname).replace(/\/$/, "");
  const htmlPath = resolve(outputDir, "." + routePath, "index.html");
  assertInside(outputDir, htmlPath);
  const html = await readFile(htmlPath, "utf8");
  const main = html.match(/<main\b[^>]*\bid="main"[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const lang = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i)?.[1];
  if (!main || !title || !lang) throw new Error(`Missing rendered main, title or language for ${canonicalUrl.href}`);

  const pageTitle = decodeEntities(title).trim();
  const markdownPath = (routePath || "/index") + ".md";
  const markdown = `<!-- lang: ${escapeHtmlAttribute(lang)} -->\n\n# ${pageTitle}\n\n<${canonicalUrl.href}>\n\n${toMarkdown(main, canonicalUrl)}\n`;
  const markdownFilePath = resolve(outputDir, "." + markdownPath);
  assertInside(outputDir, markdownFilePath);
  await writeFile(markdownFilePath, markdown);

  const alternateUrl = new URL(markdownPath, canonicalUrl.origin).href;
  const linkMetadata = `<link rel="alternate" type="text/markdown" href="${escapeHtmlAttribute(alternateUrl)}">`;
  const updatedHtml = html.replace(/<\/head>/i, linkMetadata + "</head>");
  if (updatedHtml === html) throw new Error(`Could not insert Markdown alternate for ${canonicalUrl.href}`);
  await writeFile(htmlPath, updatedHtml);

  return {
    canonicalUrl,
    markdownPath,
    title: pageTitle,
    lang,
    siteName: metaContent(html, "og:site_name"),
    description: metaContent(html, "description"),
    markdown,
  };
}

function markdownLink(label, href) {
  return `[${label.replace(/[\][]/g, "\\$&")}](<${href}>)`;
}

async function readBusinessFacts() {
  const source = await readFile(join(projectRoot, "src/config/content.ts"), "utf8");
  const field = (name) => source.match(new RegExp(`\\b${name}:\\s*"([^"]+)"`))?.[1];
  const values = {address: field("address"), phone: field("phone"), whatsapp: field("whatsapp"), googleMapsCid: field("googleMapsCid")};
  if (Object.values(values).some((value) => !value)) throw new Error("Missing contact constants in src/config/content.ts");
  return [
    `Address: ${values.address}`,
    `Phone: ${values.phone}`,
    `WhatsApp: ${values.whatsapp}`,
    `Google Maps: ${values.googleMapsCid}`,
    "Service area: Antalya Province, Türkiye",
    "Languages: Russian, English, Turkish (CIS languages understood; translator used for European languages)",
    "Warranty: Up to 24 months (terms confirmed when discussing the work)",
  ];
}

async function writeIndexes(outputDir, pages, home) {
  const links = pages.map(({canonicalUrl, markdownPath, title}) => markdownLink(title, new URL(markdownPath, canonicalUrl.origin).href));
  const summary = home.facts
    ? [`> ${home.description || home.title}`, ">", ...home.facts.map((line) => `> ${line}`)]
    : [`> ${home.description || home.title}`];
  const languages = home.localized?.length ? ["", "## Languages", "", ...home.localized.map((link) => "- " + link)] : [];
  const index = [
    `# ${home.siteName || home.title}`,
    "",
    ...summary,
    "",
    `## ${home.title}`,
    "",
    ...links.map((link) => "- " + link),
    ...languages,
    "",
  ].join("\n");
  await writeFile(join(outputDir, "llms.txt"), index);
  await writeFile(join(outputDir, "llms-full.txt"), pages.map(({markdown}) => markdown.trim()).join("\n\n---\n\n") + "\n");
}

async function readSitemapUrls(sitemapUrl, outputDir, visited = new Set()) {
  if (sitemapUrl.origin !== "https://kotremont.com" || visited.has(sitemapUrl.href) || visited.size > 30) {
    throw new Error(`Invalid or repeated sitemap reference: ${sitemapUrl.href}`);
  }
  visited.add(sitemapUrl.href);
  const sitemapPath = resolve(outputDir, decodeURIComponent(sitemapUrl.pathname).replace(/^\//, ""));
  assertInside(outputDir, sitemapPath);
  const xml = await readFile(sitemapPath, "utf8");
  const childSitemaps = [...xml.matchAll(/<sitemap\b[^>]*>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<\/sitemap>/gi)].map(
    ([, loc]) => new URL(decodeEntities(loc.trim()), sitemapUrl)
  );
  if (childSitemaps.length) {
    const nested = await Promise.all(childSitemaps.map((url) => readSitemapUrls(url, outputDir, visited)));
    return nested.flat();
  }
  return [...xml.matchAll(/<url\b[^>]*>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/gi)]
    .map(([, loc]) => new URL(decodeEntities(loc.trim()), sitemapUrl))
    .filter((url) => url.origin === sitemapUrl.origin && !url.search && !url.hash);
}

function assertInside(directory, filePath) {
  const pathFromDirectory = relative(directory, filePath);
  if (pathFromDirectory === ".." || pathFromDirectory.startsWith(`..${sep}`) || pathFromDirectory.startsWith(sep)) {
    throw new Error(`Generated content path escapes the static output directory: ${filePath}`);
  }
}

function metaContent(html, name) {
  for (const [, attributes] of html.matchAll(/<meta\b([^>]+)>/gi)) {
    const key = attributes.match(/\b(?:name|property)=["']([^"']+)["']/i)?.[1];
    if (key?.toLowerCase() !== name.toLowerCase()) continue;
    const content = attributes.match(/\bcontent=["']([^"']*)["']/i)?.[1];
    if (content) return decodeEntities(content).trim();
  }
  return "";
}

function escapeHtmlAttribute(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function toMarkdown(html, canonicalUrl) {
  const root = {tag: "root", attrs: {}, children: []};
  const stack = [root];
  const tokens = html.match(/<!--[\s\S]*?-->|<![^>]*>|<(?:[^>'"]|"[^"]*"|'[^']*')+>|[^<]+/g) ?? [];
  for (const token of tokens) {
    if (token.startsWith("<!")) continue;
    if (token.startsWith("</")) {
      const tag = token.match(/^<\/\s*([\w:-]+)/)?.[1]?.toLowerCase();
      const index = stack.findLastIndex((node) => node.tag === tag);
      if (index > 0) stack.length = index;
    } else {
      appendToken(stack, token);
    }
  }
  return render(root, canonicalUrl)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function appendToken(stack, token) {
  if (!token.startsWith("<")) {
    stack.at(-1).children.push({tag: "text", text: decodeEntities(token)});
    return;
  }
  const match = token.match(/^<\s*([\w:-]+)([\s\S]*?)\s*\/?>$/);
  if (!match) return;
  const tag = match[1].toLowerCase();
  const attrs = Object.fromEntries(
    [...match[2].matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)].map(([, key, double, single, bare]) => [
      key.toLowerCase(),
      double ?? single ?? bare ?? "",
    ])
  );
  const node = {tag, attrs, children: []};
  stack.at(-1).children.push(node);
  if (!/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(tag) && !token.endsWith("/>")) stack.push(node);
}

function omitNode({tag, attrs}) {
  return (
    ["script", "style", "noscript", "svg", "button", "dialog"].includes(tag) ||
    attrs.class?.split(/\s+/).includes("breadcrumbs") ||
    attrs.hidden !== undefined ||
    attrs["aria-hidden"] === "true" ||
    attrs.role === "dialog"
  );
}

function renderAnchor(href, content, canonicalUrl) {
  if (!href) return content;
  return " " + markdownLink(content, new URL(decodeEntities(href), canonicalUrl).href) + " ";
}

function render(node, canonicalUrl) {
  if (node.tag === "text") return node.text.replace(/\s+/g, " ");
  if (omitNode(node)) return "";
  if (node.tag === "br") return "\n";
  const content = node.children
    .map((child) => render(child, canonicalUrl))
    .join("")
    .trim();
  if (!content) return "";
  // writePage already emits the document's single top-level `#` title, so demote
  // headings inside <main> by one level (clamped to h6) to avoid duplicate H1s.
  if (/^h[1-6]$/.test(node.tag)) {
    const level = Math.min(6, Number(node.tag[1]) + 1);
    return `\n\n${"#".repeat(level)} ${content}\n\n`;
  }
  if (node.tag === "a") return renderAnchor(node.attrs.href, content, canonicalUrl);
  if (node.tag === "li") return `\n- ${content}\n`;
  if (
    ["p", "div", "section", "article", "aside", "header", "footer", "nav", "ol", "ul", "details", "summary", "dl", "dt", "dd"].includes(
      node.tag
    )
  )
    return `\n\n${content}\n\n`;
  return content;
}

function decodeEntities(value) {
  const named = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
    ndash: "–",
    mdash: "—",
    rsquo: "’",
    lsquo: "‘",
    rdquo: "”",
    ldquo: "“",
  };
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === "#")
      return String.fromCodePoint(code[1]?.toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10));
    return named[code.toLowerCase()] ?? entity;
  });
}
