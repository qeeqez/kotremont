// vite.config.ts
import {defineConfig, lazyPlugins} from "vite-plus";
import tsConfigPaths from "vite-tsconfig-paths";
import {tanstackStart} from "@tanstack/react-start/plugin/vite";
import richSvg from "vite-plugin-react-rich-svg";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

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
    ignorePatterns: ["routeTree.gen.ts"],
  },
  lint: {
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    plugins: ["react", "react-perf"],
    ignorePatterns: ["*.html", "routeTree.gen.ts"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  server: {
    port: 3000,
  },
  plugins: lazyPlugins(() => [
    tsConfigPaths(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoStaticPathsDiscovery: true,
        concurrency: 16,
      },
    }),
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
    viteReact(),
    tailwindcss(),
  ]),
});
