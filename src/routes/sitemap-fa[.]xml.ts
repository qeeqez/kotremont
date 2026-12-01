import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-fa.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("fa"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
