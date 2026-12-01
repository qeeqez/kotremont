// Locale-independent identifiers shared by app code and vite.config.ts.
// This module MUST NOT import paraglide: vite.config.ts runs in plain Node
// where the plugin's virtual modules cannot be resolved.
export const reviewIds = ["01", "02", "03", "04", "05", "06"] as const;

export const featuredReviewIds = ["03", "05"] as const;

export function reviewAnchor(id: string) {
  return "review-" + id;
}

export const repairScopeAnchors = {
  cosmetic: "cosmetic-repair",
  capital: "capital-repair",
} as const;

export const serviceSlugs = ["interior", "exterior", "fabrication", "handyman", "odor-removal"] as const;
