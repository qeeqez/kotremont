import {globSync, readFileSync} from "node:fs";
import {describe, expect, it} from "vite-plus/test";
import {brandAssets, palette} from "./brand";

describe("Shared brand colors", () => {
  it("keeps literal colors out of stylesheets and UI components", () => {
    const literal = /(?:^|[\s:'"])(?:#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|(?:rgba?|hsla?|oklch|oklab)\()/i;
    for (const file of globSync("src/**/*.{css,tsx}")) {
      expect(readFileSync(file, "utf8"), `Use the shared palette in ${file}`).not.toMatch(literal);
    }
  });

  it("keeps the standalone logo in sync with the primary action", () => {
    const svg = readFileSync("public/logo.svg", "utf8");
    const colors = [...svg.matchAll(/(?:fill|stroke)="(#[\da-f]+)"/gi)].map(([, color]) =>
      color.toLowerCase().replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3")
    );
    expect(new Set(colors)).toEqual(new Set([palette.ink, palette.signal, palette.white]));
  });

  it("keeps the standalone fallback current", () => {
    const html = readFileSync("public/404.html", "utf8");
    const regenerate = "Run vpr generate:fallback-404";
    expect(html, regenerate).toContain(`name="theme-color" content="${palette.white}"`);
    expect(html, regenerate).toContain(`src="${brandAssets.logo}"`);
    for (const [name, color] of Object.entries(palette)) {
      expect(html, regenerate).toContain(`--${name}: ${color};`);
    }
  });
});
