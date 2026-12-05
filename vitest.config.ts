import {defineConfig} from "vite-plus";

// Unit tests run without the Cloudflare Vite plugin (it needs a Workers
// runtime). Vitest prefers this file over vite.config.ts when both exist.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
});
