import {createFileRoute} from "@tanstack/react-router";

export const Route = createFileRoute("/og/$")({
  server: {
    handlers: {
      GET: async ({params, request}) => {
        const [{resolveOgPage}, {encodeBase64, renderOgPng}, {getLocale}] = await Promise.all([
          import("@/lib/og/pages"),
          import("@/lib/og/render.server"),
          import("@/paraglide/runtime.js"),
        ]);
        const page = resolveOgPage(params._splat ?? "");
        if (!page) return new Response("Not Found", {status: 404});
        const png = await renderOgPng(page, getLocale());
        if (request.headers.get("x-og-prerender") === "base64") {
          return new Response(encodeBase64(png), {
            headers: {"content-type": "text/plain; charset=utf-8"},
          });
        }
        return new Response(png, {
          headers: {
            "content-type": "image/png",
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
