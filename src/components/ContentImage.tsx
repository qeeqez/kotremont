import type {ComponentPropsWithoutRef} from "react";

type ContentImageProps = Omit<ComponentPropsWithoutRef<"img">, "src" | "alt"> & {
  src: string;
  alt: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
};

export function ContentImage({src, alt, avifSrcSet, webpSrcSet, srcSet, sizes, className, ...image}: ContentImageProps) {
  const base = src.replace(/\.(?:avif|webp)$/, "");
  const avif = avifSrcSet ?? base + ".avif";
  const webp = webpSrcSet ?? srcSet ?? base + ".webp";
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img {...image} src={src} srcSet={srcSet} alt={alt} sizes={sizes} />
    </picture>
  );
}
