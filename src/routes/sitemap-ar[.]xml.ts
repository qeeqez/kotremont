import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-ar.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("ar"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
