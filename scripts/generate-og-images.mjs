// Generates localized 1200x630 Open Graph PNG images for every configured locale.
// Run: node scripts/generate-og-images.mjs
import {execFileSync} from "node:child_process";
import {existsSync, readFileSync} from "node:fs";
import {join} from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const RTL_LOCALES = new Set(["ar", "fa"]);
const NO_TRACKING_LOCALES = new Set(["ar", "fa", "hy", "ka", "zh"]);

const MAX_HEADLINE_SIZE = 106;
const MIN_HEADLINE_SIZE = 64;
const MAX_HEADLINE_WIDTH = 760;
const HEADLINE_CENTER_Y = 296;

const readJson = (relativePath) => JSON.parse(readFileSync(join(ROOT, relativePath), "utf8"));

const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const resolveRsvgConvert = () => {
  if (process.env.RSVG_CONVERT) return process.env.RSVG_CONVERT;
  const homebrewPath = "/opt/homebrew/bin/rsvg-convert";
  return existsSync(homebrewPath) ? homebrewPath : "rsvg-convert";
};

const getFontStacks = (locale) => {
  switch (locale) {
    case "ar":
    case "fa":
      return {
        brand: "Manrope, Helvetica Neue, Arial, Geeza Pro, sans-serif",
        location: "Geeza Pro, Manrope, Helvetica Neue, Arial, sans-serif",
        headline: "Geeza Pro, Arial, sans-serif",
      };
    case "hy":
      return {
        brand: "Manrope, Arial, Noto Sans Armenian, sans-serif",
        location: "Manrope, Arial, Noto Sans Armenian, sans-serif",
        headline: "Golos Text, Manrope, Arial, Noto Sans Armenian, sans-serif",
      };
    case "ka":
      // Avoid Arial / Arial Unicode MS before sans-serif so Pango picks bold .SF Georgian.
      return {
        brand: "Manrope, Helvetica, sans-serif",
        location: "Manrope, Helvetica, sans-serif",
        headline: "Golos Text, Manrope, Helvetica, sans-serif",
      };
    case "zh":
      return {
        brand: "Manrope, Arial, Hiragino Sans GB, Heiti SC, sans-serif",
        location: "Manrope, Arial, Hiragino Sans GB, Heiti SC, sans-serif",
        headline: "Golos Text, Manrope, Arial, Hiragino Sans GB, Heiti SC, sans-serif",
      };
    default:
      return {
        brand: "Manrope, Arial, Noto Sans Armenian, Geeza Pro, Hiragino Sans GB, Heiti SC, sans-serif",
        location: "Manrope, Arial, Noto Sans Armenian, Geeza Pro, Hiragino Sans GB, Heiti SC, sans-serif",
        headline: "Golos Text, Manrope, Arial, Noto Sans Armenian, Geeza Pro, Hiragino Sans GB, Heiti SC, sans-serif",
      };
  }
};

const charAdvanceEm = (ch) => {
  if (/[\u4e00-\u9fff]/.test(ch)) return 1.04;
  if (/[\u10a0-\u10ff]/.test(ch)) return 0.72;
  if (/[\u0530-\u058f]/.test(ch)) return 0.7;
  if (/[\u0600-\u06ff]/.test(ch)) return 0.52;
  if (ch === " ") return 0.28;
  if (/[iIljtfr1'’.,\-|]/.test(ch)) return 0.34;
  if (/[mwMWЖФШЩЮД@%ӘӨ]/.test(ch)) return 0.8;
  if (ch !== ch.toLowerCase() && ch === ch.toUpperCase()) return 0.68;
  return 0.57;
};

const estimateLineWidth = (text, fontSize, letterSpacing) => {
  const chars = [...text];
  const advance = chars.reduce((sum, ch) => sum + charAdvanceEm(ch) * fontSize, 0);
  const tracking = Math.max(0, chars.length - 1) * letterSpacing;
  return advance + tracking;
};

const computeHeadlineLayout = (locale, prefix, accent) => {
  const useTracking = !NO_TRACKING_LOCALES.has(locale);
  for (let fontSize = MAX_HEADLINE_SIZE; fontSize >= MIN_HEADLINE_SIZE; fontSize -= 2) {
    const letterSpacing = useTracking ? Math.round(-4.5 * (fontSize / MAX_HEADLINE_SIZE) * 10) / 10 : 0;
    const maxWidth = Math.max(estimateLineWidth(prefix, fontSize, letterSpacing), estimateLineWidth(accent, fontSize, letterSpacing));
    if (maxWidth <= MAX_HEADLINE_WIDTH || fontSize === MIN_HEADLINE_SIZE) {
      const lineHeight = Math.round((112 / MAX_HEADLINE_SIZE) * fontSize);
      const y1 = Math.round(HEADLINE_CENTER_Y - (lineHeight - 0.72 * fontSize) / 2);
      const y2 = y1 + lineHeight;
      const xLtr = Math.round(76 - 0.047 * fontSize);
      return {fontSize, letterSpacing, y1, y2, xLtr};
    }
  }
  return {fontSize: MIN_HEADLINE_SIZE, letterSpacing: 0, y1: 286, y2: 354, xLtr: 73};
};

const getDirectionalLayout = (isRtl, xLtr) => ({
  cardX: isRtl ? 76 : 900,
  logoX: (isRtl ? 76 : 900) + 24,
  accentRulePath: isRtl ? "M1042 552h82" : "M76 552h82",
  brandAttrs: isRtl ? `x="1124" y="116" text-anchor="start" direction="rtl"` : `x="76" y="116"`,
  locationAttrs: isRtl ? `x="76" y="504" text-anchor="end" direction="rtl"` : `x="1124" y="504" text-anchor="end"`,
  headlineAttrs: isRtl ? ` text-anchor="start" direction="rtl"` : "",
  headlineX: isRtl ? 1124 : xLtr,
});

const buildSvg = ({locale, brandName, locationLabel, prefix, accent, altText, logoDataUri}) => {
  const fonts = getFontStacks(locale);
  const {fontSize, letterSpacing, y1, y2, xLtr} = computeHeadlineLayout(locale, prefix, accent);
  const {cardX, logoX, accentRulePath, brandAttrs, locationAttrs, headlineAttrs, headlineX} = getDirectionalLayout(
    RTL_LOCALES.has(locale),
    xLtr
  );
  const trackingAttr = letterSpacing !== 0 ? ` letter-spacing="${letterSpacing}"` : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <title>${escapeXml(altText)}</title>
  <defs>
    <linearGradient id="graphite-surface" x1="0%" y1="85%" x2="100%" y2="10%">
      <stop stop-color="#24211e" />
      <stop offset="1" stop-color="#44372c" />
    </linearGradient>
  </defs>
  <path d="M0 0h1200v630H0z" fill="url(#graphite-surface)" />
  <path d="M76 552h1048" fill="none" stroke="#a99883" stroke-opacity=".55" />
  <rect x="${cardX}" y="214" width="224" height="176" rx="8" fill="#f0ece4" />
  <image x="${logoX}" y="235" width="176" height="132" href="${logoDataUri}" xlink:href="${logoDataUri}" />
  <g font-size="30" font-weight="800">
    <text ${brandAttrs} font-family="${fonts.brand}" fill="#fff9ee">${escapeXml(brandName)}</text>
    <text ${locationAttrs} font-family="${fonts.location}" fill="#d8cdbb">${escapeXml(locationLabel)}</text>
  </g>
  <g font-family="${fonts.headline}" font-size="${fontSize}" font-weight="700"${trackingAttr} fill="#fff9ee">
    <text x="${headlineX}" y="${y1}"${headlineAttrs}>${escapeXml(prefix)}</text>
    <text x="${headlineX}" y="${y2}"${headlineAttrs}>${escapeXml(accent)}</text>
  </g>
  <path d="${accentRulePath}" fill="none" stroke="#ffd24a" stroke-width="3" />
</svg>
`;
};

const main = () => {
  const rsvgConvert = resolveRsvgConvert();
  const settings = readJson("project.inlang/settings.json");
  const locales = settings.locales;
  const logoSvg = readFileSync(join(ROOT, "public/logo.svg"));
  const logoDataUri = `data:image/svg+xml;base64,${logoSvg.toString("base64")}`;

  for (const locale of locales) {
    const messages = readJson(`messages/${locale}.json`);
    const brandName = messages.brand_name;
    const locationLabel = `${messages.brand_city}, ${messages.brand_country}`;
    const prefix = messages.home_hero_title_prefix;
    const accent = messages.home_hero_title_accent;
    const altText = messages.seo_og_image_alt;

    const svg = buildSvg({
      locale,
      brandName,
      locationLabel,
      prefix,
      accent,
      altText,
      logoDataUri,
    });

    const outputPath = join(ROOT, "public", `og-image-${locale}.png`);
    execFileSync(rsvgConvert, ["-w", "1200", "-h", "630", "-o", outputPath], {
      input: svg,
      stdio: ["pipe", "inherit", "inherit"],
    });
    const layout = computeHeadlineLayout(locale, prefix, accent);
    console.log(`generated public/og-image-${locale}.png (font-size=${layout.fontSize})`);
  }
};

main();
