import {defineConfig} from 'vite'
import preact from '@preact/preset-vite'
import svgr from "vite-plugin-svgr";
import sitemap from 'vite-plugin-sitemap'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    preact(),
    tailwindcss(),
    svgr(),
    sitemap({
      hostname: 'https://kotremont.com/',
      changefreq: 'monthly',
      priority: 1.0,
    }),
  ],
  server: {
    allowedHosts: [
      "dev.matterse.com"
    ]
  }
})
