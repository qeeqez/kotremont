import {brandAssets, palette} from "@/config/brand";
import {createFileRoute} from "@tanstack/react-router";
import {normalizeLocalizedHref} from "../lib/seo";
import {m} from "../paraglide/messages.js";
import {getLocale} from "../paraglide/runtime.js";

export const Route = createFileRoute("/manifest.json")({
  server: {
    handlers: {
      GET: () => {
        const locale = getLocale();
        const startUrl = normalizeLocalizedHref("/", locale);
        return new Response(
          JSON.stringify({
            short_name: m.manifest_short(),
            name: m.manifest_name(),
            description: m.manifest_description(),
            lang: locale,
            id: startUrl,
            start_url: startUrl,
            scope: "/",
            icons: [
              {src: brandAssets.smallIcon, type: "image/png", sizes: "192x192", purpose: "any"},
              {src: brandAssets.icon, type: "image/png", sizes: "512x512", purpose: "any"},
              {src: brandAssets.maskableIcon, type: "image/png", sizes: "512x512", purpose: "maskable"},
            ],
            shortcuts: [
              {
                name: m.manifest_shortcut_services(),
                short_name: m.manifest_shortcut_services_short(),
                url: normalizeLocalizedHref("/services", locale),
              },
              {
                name: m.manifest_shortcut_contact(),
                short_name: m.manifest_shortcut_contact_short(),
                url: normalizeLocalizedHref("/contact", locale),
              },
            ],
            display: "standalone",
            theme_color: palette.white,
            background_color: palette.white,
          }),
          {headers: {"content-type": "application/manifest+json; charset=utf-8"}}
        );
      },
    },
  },
});
