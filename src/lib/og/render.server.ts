import {createElement} from "react";
import {render} from "takumi-js";
import {ogFontDescriptors, ogLogoBase64} from "virtual:og-assets";
import {getTextDirection} from "@/paraglide/runtime.js";
import {OgCard} from "./card";
import type {OgPageData} from "./pages";

const LOGO_IMAGE_SRC = "kotremont-logo";

type OgFontLoader = {
  name: string;
  unicodeRange: [number, number][];
  data: () => Uint8Array<ArrayBuffer>;
};

function decodeBase64(base64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

export function encodeBase64(bytes: Uint8Array): string {
  const chunks: string[] = [];
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + 0x8000)));
  }
  return btoa(chunks.join(""));
}

let cachedFonts: OgFontLoader[] | undefined;
let cachedLogoBytes: Uint8Array<ArrayBuffer> | undefined;

function getFonts() {
  if (!cachedFonts) {
    cachedFonts = ogFontDescriptors.map((descriptor) => ({
      name: descriptor.name,
      unicodeRange: descriptor.unicodeRange,
      data: () => decodeBase64(descriptor.base64),
    }));
  }
  return cachedFonts;
}

function getLogoImages() {
  if (!cachedLogoBytes) {
    cachedLogoBytes = decodeBase64(ogLogoBase64);
  }
  return [{src: LOGO_IMAGE_SRC, data: cachedLogoBytes, cache: "auto" as const}];
}

export async function renderOgPng(page: OgPageData, locale: string) {
  const isRtl = getTextDirection(locale) === "rtl";
  return render(createElement(OgCard, {page, locale, isRtl, logoSrc: LOGO_IMAGE_SRC}), {
    width: 1200,
    height: 630,
    format: "png",
    lang: locale,
    fonts: getFonts(),
    images: getLogoImages(),
    emoji: false,
  });
}
