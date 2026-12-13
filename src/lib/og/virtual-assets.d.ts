declare module "virtual:og-assets" {
  export type OgFontDescriptor = {
    name: string;
    unicodeRange: [number, number][];
    base64: string;
  };

  export const ogLogoDataUri: string;
  export const ogLogoBase64: string;
  export const ogFontDescriptors: OgFontDescriptor[];
}
