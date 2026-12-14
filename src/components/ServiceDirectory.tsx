import {ArrowRight} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {ContentImage} from "@/components/ContentImage";
import {getServiceSummaries} from "@/config/service-summaries";

export function ServiceDirectory() {
  return (
    <ul className="service-directory">
      {getServiceSummaries().map(({slug, shortTitle, description, illustrationSrc}, index) => {
        const base = illustrationSrc.replace(/\.webp$/, "");
        const avifSrcSet = `${base}-thumb.avif 180w, ${base}-small.avif 360w, ${base}.avif 1080w`;
        const webpSrcSet = `${base}-thumb.webp 180w, ${base}-small.webp 360w, ${base}.webp 1080w`;
        return (
          <li className="service-row" key={slug}>
            <ContentImage
              src={`${base}-thumb.webp`}
              avifSrcSet={avifSrcSet}
              webpSrcSet={webpSrcSet}
              srcSet={webpSrcSet}
              sizes={
                index < 2
                  ? "(max-width: 820px) 24vw, (max-width: 1380px) 44vw, 610px"
                  : "(max-width: 820px) 24vw, (max-width: 1380px) 30vw, 400px"
              }
              alt=""
              width="360"
              height="270"
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>
                <Link className="service-link" to="/services/$category" params={{category: slug}}>
                  <span>{shortTitle}</span>
                  <ArrowRight size={21} aria-hidden="true" />
                </Link>
              </h3>
              <p>{description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
