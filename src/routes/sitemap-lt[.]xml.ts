import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-lt.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("lt"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
