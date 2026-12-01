import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-az.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("az"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
