// CSS uses these names as custom properties. Metadata and social cards need literal values.
export const palette = {
  white: "#ffffff",
  stone: "#f4f5f6",
  line: "#e1e5e8",
  "control-line": "#727e89",
  ink: "#0f2236",
  muted: "#505c68",
  "accent-hover": "#304d69",
  "accent-soft": "#e9edf0",
  signal: "#ffd438",
  "signal-hover": "#ffe16e",
  "signal-edge": "#ebbc23",
  "dark-line": "#728294",
  "dark-muted": "#ced7e0",
} as const;

export const paletteCss = `:root{${Object.entries(palette)
  .map(([name, color]) => `--${name}:${color}`)
  .join(";")}}`;

// Preserve canonical icon paths for search engines. Displayed and installed assets are cached as immutable.
const version = `?v=${palette.signal.slice(1)}`;
export const logoPath = "/logo.svg";
export const iconPath = "/icon.png";
export const brandAssets = {
  favicon: "/favicon.ico",
  logo: logoPath + version,
  icon: iconPath + version,
  smallIcon: "/icon-192.png" + version,
  maskableIcon: "/icon-maskable.png" + version,
  touchIcon: "/apple-touch-icon.png" + version,
} as const;
