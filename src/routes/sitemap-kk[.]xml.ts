import {createFileRoute} from "@tanstack/react-router";
import {renderLocaleSitemap} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap-kk.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(renderLocaleSitemap("kk"), {
          headers: {"content-type": "application/xml; charset=utf-8"},
        }),
    },
  },
});
