import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-nl.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("nl"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
