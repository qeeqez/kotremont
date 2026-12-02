import {ArrowRight} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {ContentImage} from "@/components/ContentImage";
import {getServices} from "@/config/services";

export function ServiceDirectory() {
  return (
    <ul className="service-directory">
      {getServices().map(({slug, shortTitle, description, illustration}) => (
        <li className="service-row" key={slug}>
          <ContentImage src={illustration.thumbnail} alt="" width="360" height="270" loading="lazy" decoding="async" />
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
      ))}
    </ul>
  );
}
