import {createFileRoute, redirect} from "@tanstack/react-router";
import {normalizeLocalizedHref} from "@/lib/seo";
import {getLocale} from "@/paraglide/runtime.js";

// Retired /blog path. The edge source of truth is public/_redirects
// (locale-preserving 308s for direct hits); this route mirrors the same
// redirect for in-app client-side navigation, where edge rules never run.
// The locale URL rewrite routes /tr/blog here, so redirect to that
// locale's home with a permanent method-preserving 308 to consolidate
// link equity. /blog stays out of the sitemap and serves no content.
export const Route = createFileRoute("/blog")({
  beforeLoad: () => {
    throw redirect({href: normalizeLocalizedHref("/", getLocale()), statusCode: 308});
  },
});
