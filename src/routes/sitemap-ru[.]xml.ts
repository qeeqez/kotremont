import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";
import {baseLocale} from "@/paraglide/runtime.js";

export const Route = createFileRoute("/sitemap-ru.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap(baseLocale), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
