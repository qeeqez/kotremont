import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-uk.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("uk"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
