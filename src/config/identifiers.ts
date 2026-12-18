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
export type ServiceSlug = (typeof serviceSlugs)[number];

export const ogPagePaths = [
  "/",
  "/services",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  "/about",
  "/reviews",
  "/contact",
] as const;

export function toOgAssetPath(path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  return clean === "/" ? "/og/index.png" : `/og${clean}.png`;
}

// English display names for the language dialog. Always English, never
// translated — the dialog sorts and filters by these.
export const languageEnglishNames: Record<string, string> = {
  ru: "Russian",
  tr: "Turkish",
  en: "English",
  uk: "Ukrainian",
  kk: "Kazakh",
  ky: "Kyrgyz",
  hy: "Armenian",
  az: "Azerbaijani",
  uz: "Uzbek",
  tg: "Tajik",
  ar: "Arabic",
  fa: "Persian",
  de: "German",
  be: "Belarusian",
  ka: "Georgian",
  tk: "Turkmen",
  lt: "Lithuanian",
  no: "Norwegian",
  sv: "Swedish",
  da: "Danish",
  fi: "Finnish",
  nl: "Dutch",
  pl: "Polish",
  zh: "Chinese",
};
