import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-tg.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("tg"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
