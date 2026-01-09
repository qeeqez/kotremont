// vite.config.ts
import {defineConfig} from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import {tanstackStart} from "@tanstack/react-start/plugin/vite";
import richSvg from "vite-plugin-react-rich-svg";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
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
  ],
});
