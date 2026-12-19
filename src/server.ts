import handler from "@tanstack/react-start/server-entry";
import {getCanonicalRedirectUrl} from "./lib/canonical-host.js";
import {paraglideMiddleware} from "./paraglide/server.js";

// Safe for prerendered and server-rendered responses alike: no
// Content-Security-Policy (TanStack Start ships inline scripts) and
// SAMEORIGIN framing (not DENY). Mirrors public/_headers, which covers
// static assets; Worker-generated responses need the headers here because
// _headers rules never apply to Worker code responses.
const securityHeaders: Array<[string, string]> = [
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "SAMEORIGIN"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Strict-Transport-Security", "max-age=63072000"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=()"],
];

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of securityHeaders) {
    if (!headers.has(name)) headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(req: Request): Promise<Response> {
    // Workers Static Assets _redirects does not support domain-level rules,
    // so www→apex (and http→https for production hosts) is enforced here.
    const canonical = getCanonicalRedirectUrl(new URL(req.url));
    if (canonical) return Response.redirect(canonical.href, 301);
    const response = await paraglideMiddleware(req, () => handler.fetch(req));
    return withSecurityHeaders(response);
  },
};
