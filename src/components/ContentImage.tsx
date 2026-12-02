import type {ComponentPropsWithoutRef} from "react";

type ContentImageProps = Omit<ComponentPropsWithoutRef<"img">, "src" | "alt"> & {
  src: string;
  alt: string;
  avifSrcSet?: string;
};

export function ContentImage({src, alt, avifSrcSet, className, sizes, ...image}: ContentImageProps) {
  const base = src.replace(/\.(?:avif|webp)$/, "");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avifSrcSet ?? base + ".avif"} sizes={sizes} />
      <img {...image} src={base + ".webp"} alt={alt} sizes={sizes} />
    </picture>
  );
}
