import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import svgr from "vite-plugin-svgr";
import sitemap from 'vite-plugin-sitemap'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    preact(),
    svgr(),
    sitemap({
      hostname: 'https://kotremont.com/',
      changefreq: 'monthly',
      priority: 1.0,
    }),
  ],
})
