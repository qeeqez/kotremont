import {defineConfig} from "cf/config";

// Static production deployment: no entrypoint, so no Worker code ships.
// src/server.ts only renders pages at build time (prerender worker).
export default defineConfig({
  worker: {
    name: "kotremont",
    compatibilityDate: "2026-12-19",
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["kotremont.com"],
  },
});
