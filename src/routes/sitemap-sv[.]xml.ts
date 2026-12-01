import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-sv.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("sv"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
