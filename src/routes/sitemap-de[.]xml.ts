import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-de.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("de"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
