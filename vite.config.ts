import {paraglideVitePlugin} from "@inlang/paraglide-js";
// vite.config.ts
import {readFileSync} from "node:fs";
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {defineConfig, lazyPlugins} from "vite-plus";
import {cloudflare} from "@cloudflare/vite-plugin";
import {devtools} from "@tanstack/devtools-vite";
import {tanstackStart} from "@tanstack/react-start/plugin/vite";
import richSvg from "vite-plugin-react-rich-svg";
import viteReact from "@vitejs/plugin-react";
import {featuredReviewIds, ogPagePaths, repairScopeAnchors, reviewAnchor, reviewIds, toOgAssetPath} from "./src/config/identifiers";
import {generateLlmMarkdown} from "./scripts/generate-llms.mjs";
import {optimizeStaticHtml} from "./scripts/optimize-static-html.mjs";
import {buildSitemapDates} from "./scripts/sitemap-dates.mjs";

const {baseLocale, locales} = JSON.parse(readFileSync("project.inlang/settings.json", "utf8")) as {
  baseLocale: string;
  locales: string[];
};
const localizedDocuments = [
  "/sitemap.xml",
  ...locales.flatMap((locale) => [`/sitemap-${locale}.xml`, locale === baseLocale ? "/manifest.json" : `/${locale}/manifest.json`]),
];
const ogPrerenderPages = locales.flatMap((locale) =>
  ogPagePaths.map((pagePath) => {
    const assetPath = toOgAssetPath(pagePath);
    const localizedPath = locale === baseLocale ? assetPath : `/${locale}${assetPath}`;
    return {
      path: localizedPath,
      sitemap: {exclude: true},
      prerender: {
        crawlLinks: false,
        headers: {"x-og-prerender": "base64"},
        async onSuccess({page, html}: {page: {path: string}; html: string}) {
          const outputPath = resolve(".cloudflare/output/v1/workers/default/assets", page.path.replace(/^\/+/, ""));
          await writeFile(outputPath, Buffer.from(html, "base64"));
        },
      },
    };
  })
);

const reviewAssetPaths = reviewIds.flatMap((id) => ["/reviews/" + id + ".avif", "/reviews/" + id + ".webp"]);
const reviewAnchorPaths = featuredReviewIds.map((id) => "/reviews#" + reviewAnchor(id));
const repairScopePaths = Object.values(repairScopeAnchors).map((anchor) => "/services#" + anchor);

const clientLoaderVirtualId = "virtual:paraglide-client-loader";
const resolvedClientLoaderVirtualId = "\0" + clientLoaderVirtualId;
const paraglideIndexPath = resolve("src/paraglide/messages/_index.js");
const ogAssetsVirtualId = "virtual:og-assets";
const resolvedOgAssetsVirtualId = "\0" + ogAssetsVirtualId;
const sitemapDatesVirtualId = "virtual:sitemap-dates";
const resolvedSitemapDatesVirtualId = "\0" + sitemapDatesVirtualId;
const seoStructuredPath = resolve("src/lib/seo-structured.ts");
const ssrOnlySeoStructuredStub = [
  `const fail = () => { throw new Error("src/lib/seo-structured.ts is SSR-only."); };`,
  `export const businessId = "";`,
  ...[
    "getInLanguage",
    "getServiceStructuredData",
    "getBusinessStructuredData",
    "getWebsiteStructuredData",
    "getHomeFaqStructuredData",
    "getHomePageStructuredData",
    "getAboutPageStructuredData",
    "getContactPageStructuredData",
    "getReviewsPageStructuredData",
    "getServicesPageStructuredData",
  ].map((name) => `export const ${name} = fail;`),
].join("\n");

type UnicodeRangeTuple = [number, number];

function parseUnicodeRange(rangeStr: string): UnicodeRangeTuple[] {
  return rangeStr
    .split(",")
    .map((entry): UnicodeRangeTuple | null => {
      const match = entry.trim().match(/^U\+([0-9a-f]+)(?:-([0-9a-f]+))?$/i);
      if (!match) return null;
      const start = parseInt(match[1], 16);
      const end = parseInt(match[2] ?? match[1], 16);
      return [start, end];
    })
    .filter((range): range is UnicodeRangeTuple => range !== null);
}

function readFontsourceSubsets(pkg: string, name: string, filter?: (file: string, unicodeRange: UnicodeRangeTuple[]) => boolean) {
  const pkgDir = resolve("node_modules/@fontsource-variable", pkg);
  const css = readFileSync(resolve(pkgDir, "index.css"), "utf8");
  const faces: Array<{name: string; unicodeRange: UnicodeRangeTuple[]; base64: string}> = [];
  for (const [, body] of css.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
    const file = body.match(/url\(\.\/files\/([^)]+)\)/)?.[1];
    const rangeStr = body.match(/unicode-range:\s*([^;]+);/)?.[1];
    if (!file || !rangeStr) continue;
    const unicodeRange = parseUnicodeRange(rangeStr);
    if (filter && !filter(file, unicodeRange)) continue;
    faces.push({
      name,
      unicodeRange,
      base64: readFileSync(resolve(pkgDir, "files", file)).toString("base64"),
    });
  }
  return faces;
}

function loadOgFontDescriptors() {
  const zhMessages = JSON.parse(readFileSync("messages/zh.json", "utf8")) as Record<string, string>;
  const zhChars = [...Object.values(zhMessages).join(""), "—·、。《》「」：，（）"];
  const zhCodepoints = [...new Set(zhChars.map((ch) => ch.codePointAt(0) ?? 0).filter((cp) => cp > 127))];
  return [
    ...readFontsourceSubsets("golos-text", "Golos Text"),
    ...readFontsourceSubsets("manrope", "Manrope", (file) => /-(?:cyrillic|latin)/.test(file)),
    ...readFontsourceSubsets("noto-sans", "Noto Sans", (file) => /-(?:cyrillic|latin)(?:-ext)?-wght-normal\.woff2$/.test(file)),
    ...readFontsourceSubsets("noto-sans-arabic", "Noto Sans Arabic", (file) => file.includes("-arabic-wght-normal")),
    ...readFontsourceSubsets("noto-sans-armenian", "Noto Sans Armenian", (file) => file.includes("-armenian-wght-normal")),
    ...readFontsourceSubsets("noto-sans-georgian", "Noto Sans Georgian", (file) => file.includes("-georgian-wght-normal")),
    ...readFontsourceSubsets("noto-sans-sc", "Noto Sans SC", (_file, ranges) =>
      zhCodepoints.some((cp) => ranges.some(([start, end]) => cp >= start && cp <= end))
    ),
  ];
}

function ogAssetsPlugin() {
  return {
    name: "og-assets-virtual-module",
    enforce: "pre" as const,
    resolveId(id: string) {
      if (id === ogAssetsVirtualId) return resolvedOgAssetsVirtualId;
    },
    load(this: {environment?: {name?: string}}, id: string) {
      if (id.split("?")[0] !== resolvedOgAssetsVirtualId) return;
      if (this.environment?.name === "client") {
        throw new Error("virtual:og-assets is SSR-only and must not be imported in the client bundle.");
      }
      const ogLogoBase64 = readFileSync(resolve("public/logo.svg")).toString("base64");
      const ogLogoDataUri = `data:image/svg+xml;base64,${ogLogoBase64}`;
      const ogFontDescriptors = loadOgFontDescriptors();
      return [
        `export const ogLogoBase64 = ${JSON.stringify(ogLogoBase64)};`,
        `export const ogLogoDataUri = ${JSON.stringify(ogLogoDataUri)};`,
        `export const ogFontDescriptors = ${JSON.stringify(ogFontDescriptors)};`,
      ].join("\n");
    },
  };
}

function sitemapDatesPlugin() {
  let cachedModule: string | undefined;
  return {
    name: "sitemap-dates-virtual-module",
    enforce: "pre" as const,
    buildStart() {
      cachedModule = undefined;
    },
    resolveId(id: string) {
      if (id === sitemapDatesVirtualId) return resolvedSitemapDatesVirtualId;
    },
    load(this: {environment?: {name?: string}}, id: string) {
      const cleanId = id.split("?")[0];
      if (cleanId === seoStructuredPath && this.environment?.name === "client") {
        return ssrOnlySeoStructuredStub;
      }
      if (cleanId !== resolvedSitemapDatesVirtualId) return;
      if (this.environment?.name === "client") {
        throw new Error("virtual:sitemap-dates is SSR-only and must not be imported in the client bundle.");
      }
      if (!cachedModule) {
        const sitemapDates = buildSitemapDates();
        cachedModule = `export const sitemapDates = ${JSON.stringify(sitemapDates)};\n`;
      }
      return cachedModule;
    },
  };
}

function splitClientLocaleMessages() {
  return {
    name: "split-client-locale-messages",
    enforce: "pre" as const,
    resolveId(id: string) {
      if (id === clientLoaderVirtualId) return resolvedClientLoaderVirtualId;
    },
    load(this: {environment?: {name?: string}}, id: string) {
      if (this.environment?.name !== "client") return;
      const cleanId = id.split("?")[0];
      if (cleanId === resolvedClientLoaderVirtualId) {
        const loaders = locales
          .map((locale) => `  ${JSON.stringify(locale)}: () => import(${JSON.stringify(`/src/paraglide/messages/${locale}.js`)})`)
          .join(",\n");
        return [
          `import {baseLocale} from "/src/paraglide/runtime.js";`,
          `const loaders = {\n${loaders}\n};`,
          `let activeMessages;`,
          `export async function loadClientLocale(locale) {`,
          `  const load = loaders[locale] ?? loaders[baseLocale];`,
          `  activeMessages = await load();`,
          `}`,
          `export function getActiveMessages() {`,
          `  return activeMessages;`,
          `}`,
        ].join("\n");
      }
      if (cleanId === paraglideIndexPath) {
        const catalog = JSON.parse(readFileSync("messages/ru.json", "utf8")) as Record<string, string>;
        const keys = Object.keys(catalog).filter((key) => key !== "$schema");
        return [
          `import {getActiveMessages} from ${JSON.stringify(clientLoaderVirtualId)};`,
          ...keys.map((key) => `export const ${key} = (...args) => getActiveMessages().${key}(...args);`),
        ].join("\n");
      }
    },
  };
}

export default defineConfig({
  environments: {
    client: {
      build: {
        target: "es2022",
        sourcemap: true,
        manifest: true,
      },
    },
  },
  fmt: {
    printWidth: 140,
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: false,
    trailingComma: "es5",
    arrowParens: "always",
    bracketSpacing: false,
    bracketSameLine: false,
    endOfLine: "lf",
    // content/blog is the blog-posts submodule: that repo owns its files.
    ignorePatterns: ["routeTree.gen.ts", "content/blog"],
  },
  lint: {
    rules: {
      "react/react-in-jsx-scope": "off",
      "jsx-a11y/prefer-tag-over-role": "off",
      "typescript/no-explicit-any": "warn",
      // Keep untrusted data boundaries explicit across the app.
      "typescript/no-restricted-types": [
        "error",
        {types: {unknown: "Use explicit domain types or UntrustedValue/UntrustedRecord at untrusted boundaries."}},
      ],
      "eslint/complexity": ["error", {max: 10}],
      "eslint/max-lines-per-function": ["error", {max: 50, skipComments: true}],
      "eslint/max-lines": ["error", {max: 250, skipBlankLines: true, skipComments: true}],
      "eslint/max-params": ["error", 3],
      "eslint/max-depth": ["error", 3],
      "eslint/max-statements": ["error", 25],
      "eslint/max-classes-per-file": ["error", 1],
      "oxc/branches-sharing-code": "warn",
      "vite-plus/prefer-vite-plus-imports": "error",
      "seo/catalog-limits": "error",
      "seo/structured-data": "error",
      "seo/indexnow-key": "error",
      "seo/sitemap-date-sources": "error",
    },
    plugins: ["react", "react-perf", "typescript", "jsx-a11y"],
    ignorePatterns: ["*.html", "docker", "public", "**tests**", "*.test.ts", "*.config.ts", "routeTree.gen.ts"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
      "./lint/seo-messages.js",
    ],
  },
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: lazyPlugins(() => [
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./src/paraglide",
      outputStructure: "locale-modules",
      // URL is the sole source of truth for the locale: "/" always serves the
      // base locale (ru) with canonical https://kotremont.com/, and
      // "/{locale}/..." serves that locale. Cookie and Accept-Language
      // (preferredLanguage) strategies are deliberately absent so crawler- or
      // user-preference headers can never change served content, canonicals,
      // or trigger locale redirects on canonical URLs.
      strategy: ["url", "baseLocale"],
    }),
    splitClientLocaleMessages(),
    ogAssetsPlugin(),
    sitemapDatesPlugin(),
    devtools(),
    tanstackStart({
      pages: [
        {path: "/"},
        ...localizedDocuments.map((path) => ({path, prerender: {crawlLinks: false}})),
        ...ogPrerenderPages,
        ...[...reviewAssetPaths, ...reviewAnchorPaths, ...repairScopePaths].map((path) => ({
          path,
          prerender: {enabled: false},
          sitemap: {exclude: true},
        })),
      ],
      sitemap: {
        enabled: false,
      },
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
    }),
    {
      name: "finalize-static-website-content",
      enforce: "post",
      apply: "build",
      buildApp: {
        order: "post",
        async handler() {
          await generateLlmMarkdown();
          await optimizeStaticHtml();
        },
      },
    },
    richSvg({
      componentLoaderOptions: {
        svgrConfig: {
          svgo: true,
          svgoConfig: {
            floatPrecision: 2,
            plugins: ["prefixIds", "convertStyleToAttrs"],
          },
          memo: true,
        },
      },
    }) as Plugin,
    // react's vite plugin must come after start's vite plugin
    viteReact({compiler: true}),
    cloudflare({
      prerenderWorker: {
        viteEnvironment: {name: "ssr"},
        config: {
          name: "kotremont-prerender",
          compatibilityDate: "2026-12-19",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "src/server.ts",
        },
      },
    }),
  ]),
});
