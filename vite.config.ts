import {paraglideVitePlugin} from "@inlang/paraglide-js";
// vite.config.ts
import {readFileSync, writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {defineConfig, lazyPlugins} from "vite-plus";
import {devtools} from "@tanstack/devtools-vite";
import {tanstackStart} from "@tanstack/react-start/plugin/vite";
import richSvg from "vite-plugin-react-rich-svg";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import {repairScopeAnchors} from "./src/config/content";
import {getFeaturedReviews, getReviews, reviewAnchor} from "./src/config/reviews";
import {generateLlmMarkdown} from "./scripts/generate-llms.mjs";

const allReviews = getReviews();
const reviewAssetPaths = allReviews.flatMap(({image}) =>
  image?.src.startsWith("/reviews/") ? [image.src, image.src.replace(/\.avif$/, ".webp")] : []
);
const reviewAnchorPaths = getFeaturedReviews().map(({id}) => "/reviews#" + reviewAnchor(id));
const repairScopePaths = Object.values(repairScopeAnchors).map((anchor) => "/services#" + anchor);

export default defineConfig({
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
      strategy: ["url", "cookie", "preferredLanguage", "baseLocale"],
    }),
    devtools(),
    tanstackStart({
      pages: [
        {path: "/"},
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
          const sitemapPath = resolve("dist/client/sitemap.xml");
          const sitemap = readFileSync(sitemapPath, "utf8");
          writeFileSync(sitemapPath, sitemap.replace(/\s*<lastmod>[^<]*<\/lastmod>/g, ""));
          await generateLlmMarkdown();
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
  ]),
});
