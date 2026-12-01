# Tasks

## 1. Replace sitemap integration

- [x] 1.1 Remove `vite-plugin-sitemap` and enable TanStack Start sitemap generation with the canonical host; verify the manifest and lockfile no longer include the plugin and the config type-checks.
- [ ] 1.2 Build the production site and verify `dist/client/sitemap.xml` contains the discovered prerendered routes with absolute `https://kotremont.com` URLs.
