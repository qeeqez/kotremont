import {paraglideVitePlugin} from "@inlang/paraglide-js";
// vite.config.ts
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {defineConfig, lazyPlugins} from "vite-plus";
import {cloudflare} from "@cloudflare/vite-plugin";
import {devtools} from "@tanstack/devtools-vite";
import {tanstackStart} from "@tanstack/react-start/plugin/vite";
import richSvg from "vite-plugin-react-rich-svg";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import {featuredReviewIds, repairScopeAnchors, reviewAnchor, reviewIds} from "./src/config/identifiers";
import {generateLlmMarkdown} from "./scripts/generate-llms.mjs";
import {optimizeStaticHtml} from "./scripts/optimize-static-html.mjs";

const {baseLocale, locales} = JSON.parse(readFileSync("project.inlang/settings.json", "utf8")) as {
  baseLocale: string;
  locales: string[];
};
const localizedDocuments = [
  "/sitemap.xml",
  ...locales.flatMap((locale) => [`/sitemap-${locale}.xml`, locale === baseLocale ? "/manifest.json" : `/${locale}/manifest.json`]),
];

const reviewAssetPaths = reviewIds.flatMap((id) => ["/reviews/" + id + ".avif", "/reviews/" + id + ".webp"]);
const reviewAnchorPaths = featuredReviewIds.map((id) => "/reviews#" + reviewAnchor(id));
const repairScopePaths = Object.values(repairScopeAnchors).map((anchor) => "/services#" + anchor);

const clientLoaderVirtualId = "virtual:paraglide-client-loader";
const resolvedClientLoaderVirtualId = "\0" + clientLoaderVirtualId;
const paraglideIndexPath = resolve("src/paraglide/messages/_index.js");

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
      "shadcn/no-restyle": "error",
      "shadcn/no-raw-colors": "error",
      // Marketing layouts and per-element letter-spacing/line-height are bespoke by design.
      "shadcn/no-arbitrary-values": ["error", {allow: ["layout", "tracking-*", "leading-*"]}],
      "shadcn/no-inline-styles": "error",
      "shadcn/require-static-classes": "error",
      // "not-prose" is a fumadocs typography opt-out marker, not a styled class.
      "shadcn/no-unknown-classes": ["error", {allow: ["not-prose"]}],
    },
    plugins: ["react", "react-perf", "typescript", "jsx-a11y"],
    ignorePatterns: ["*.html", "docker", "public", "**tests**", "*.test.ts", "*.config.ts", "routeTree.gen.ts"],
    overrides: [
      {
        // OG images render through @takumi-rs/image-response — style objects are its API, no Tailwind classes apply.
        files: ["src/lib/og.server.tsx"],
        rules: {"shadcn/no-inline-styles": "off", "shadcn/no-raw-colors": "off"},
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
      {
        name: "shadcn",
        specifier: "@shadcn/lint",
      },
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
    devtools(),
    tanstackStart({
      pages: [
        {path: "/"},
        ...localizedDocuments.map((path) => ({path, prerender: {crawlLinks: false}})),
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
    tailwindcss(),
    cloudflare({
      prerenderWorker: {
        viteEnvironment: {name: "ssr"},
        config: {
          name: "kotremont-prerender",
          compatibilityDate: "2026-01-09",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "src/server.ts",
        },
      },
    }),
  ]),
});
