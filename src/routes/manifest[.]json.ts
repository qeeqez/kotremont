import {createFileRoute} from "@tanstack/react-router";
import {m} from "../paraglide/messages.js";
import {getLocale, localizeHref} from "../paraglide/runtime.js";

export const Route = createFileRoute("/manifest.json")({
  server: {
    handlers: {
      GET: () => {
        const locale = getLocale();
        const startUrl = localizeHref("/", {locale});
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
              {src: "/icon-192.png", type: "image/png", sizes: "192x192", purpose: "any"},
              {src: "/icon.png", type: "image/png", sizes: "512x512", purpose: "any"},
              {src: "/icon-maskable.png", type: "image/png", sizes: "512x512", purpose: "maskable"},
            ],
            shortcuts: [
              {
                name: m.manifest_shortcut_services(),
                short_name: m.manifest_shortcut_services_short(),
                url: localizeHref("/services", {locale}),
              },
              {
                name: m.manifest_shortcut_contact(),
                short_name: m.manifest_shortcut_contact_short(),
                url: localizeHref("/contact", {locale}),
              },
            ],
            display: "standalone",
            theme_color: "#fbfaf7",
            background_color: "#fbfaf7",
          }),
          {headers: {"content-type": "application/manifest+json; charset=utf-8"}}
        );
      },
    },
  },
});
