import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-fi.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("fi"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
