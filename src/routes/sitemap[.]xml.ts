import {createFileRoute} from "@tanstack/react-router";
import {renderSitemapIndex} from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => new Response(renderSitemapIndex(), {headers: {"content-type": "application/xml; charset=utf-8"}}),
    },
  },
});
