const apexHost = "kotremont.com";
const wwwHost = `www.${apexHost}`;

/**
 * Returns the canonical URL when a request host needs canonicalization,
 * or null when the URL is already canonical (or non-production).
 *
 * - www.kotremont.com → https://kotremont.com (apex is canonical)
 * - http: → https: upgrade for the production hosts only
 *
 * Preview hosts (*.workers.dev) and localhost never match, so local
 * development and preview deployments are unaffected.
 */
export function getCanonicalRedirectUrl(url: URL): URL | null {
  if (url.hostname === wwwHost) {
    const target = new URL(url.href);
    target.hostname = apexHost;
    target.protocol = "https:";
    return target;
  }
  if (url.hostname === apexHost && url.protocol === "http:") {
    const target = new URL(url.href);
    target.protocol = "https:";
    return target;
  }
  return null;
}
