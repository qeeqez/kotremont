import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-pl.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("pl"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
