// Guards that user-facing copy lives in the Paraglide catalog.
// Run: vpr check:i18n:coverage (or: node scripts/check-paraglide-coverage.mjs)
// Fails when:
//  1. Cyrillic text appears in src/ outside src/paraglide/ (generated) —
//     all rendered copy must come from messages/ru.json.
//  2. A raw JSX text node with letters is hardcoded in routes/components.
//  3. A message key in messages/ru.json is never called via m.*,
//     or m.* references a key missing from the catalog.
// Static Russian fallbacks that cannot consume messages (no JS runtime)
// are allowlisted here with the reason documented.
import {readdirSync, readFileSync, statSync} from "node:fs";
import {join, relative} from "node:path";

const root = new URL("..", import.meta.url).pathname;
const srcDir = join(root, "src");

// public/404.html is generated from messages/ru.json and og-image-ru.svg is
// localized artwork with baked-in text (future locales redesign the asset).
const allowlistedFiles = new Set([
  "public/404.html",
  "public/og-image-ru.svg",
  "openspec/changes/archive/2026-12-01-rebuild-company-website/design.md",
]);

const fallback404Marker = "scripts/generate-fallback-404.mjs";

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return walk(path);
    return [path];
  });
}

const failures = [];

// 1 + 2: scan source files for hardcoded copy.
for (const path of walk(srcDir)) {
  if (path.includes(`${"/"}paraglide${"/"}`)) continue;
  if (!/\.(tsx?|css)$/.test(path)) continue;
  const rel = relative(root, path);
  const content = readFileSync(path, "utf8");
  const lines = content.split("\n");
  for (const [index, line] of lines.entries()) {
    if (/[\p{Script=Cyrillic}]/u.test(line)) failures.push(`${rel}:${index + 1}: Cyrillic outside messages catalog`);
    if (/\.tsx$/.test(path) && />[^<>{}]*[A-Za-z\u0400-\u045F][^<>{}]*</.test(line) && !line.trim().startsWith("//"))
      failures.push(`${rel}:${index + 1}: possible hardcoded JSX text`);
  }
}

// 1b: scan remaining repo text files (docs excluded via allowlist).
for (const path of walk(root)) {
  const rel = relative(root, path);
  if (rel.startsWith("messages/")) continue; // the catalog itself
  if (!rel.startsWith("public/")) continue;
  if (allowlistedFiles.has(rel)) continue;
  if (!/\.(html|json|svg|txt)$/.test(path)) continue;
  const content = readFileSync(path, "utf8");
  if (/[\p{Script=Cyrillic}]/u.test(content)) failures.push(`${rel}: Cyrillic outside allowlist`);
}

// The edge fallback must stay generated from the catalog, never hand-edited.
const fallback404 = readFileSync(join(root, "public/404.html"), "utf8");
if (!fallback404.includes(fallback404Marker)) failures.push("public/404.html: regenerate with vpr generate:fallback-404");

// 3: catalog keys vs message calls must match exactly (static generators read
// the catalog through property access instead of m.*).
const catalog = JSON.parse(readFileSync(join(root, "messages/ru.json"), "utf8"));
const keys = Object.keys(catalog).filter((key) => key !== "$schema");
const used = new Set();
for (const path of [...walk(srcDir), ...walk(join(root, "scripts"))]) {
  if (path.includes(`${"/"}paraglide${"/"}`)) continue;
  if (!/\.(tsx?|mjs)$/.test(path)) continue;
  const content = readFileSync(path, "utf8");
  for (const match of content.matchAll(/\bm\.([A-Za-z0-9_]+)/g)) used.add(match[1]);
  for (const match of content.matchAll(/\bmessages\.([A-Za-z0-9_]+)\b(?!["'])/g)) used.add(match[1]);
}
for (const key of keys) if (!used.has(key)) failures.push(`messages/ru.json: unused key "${key}"`);
for (const name of used) if (!keys.includes(name)) failures.push(`messages/ru.json: missing key "${name}"`);

if (failures.length > 0) {
  console.error(`paraglide coverage check failed (${failures.length}):`);
  for (const failure of failures) console.error(" - " + failure);
  process.exit(1);
}
console.log(`paraglide coverage ok: ${keys.length} keys, all used, no hardcoded copy.`);
