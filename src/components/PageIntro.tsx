import type {ReactNode} from "react";
import {ChevronRight} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {m} from "@/paraglide/messages.js";

type PageIntroProps = {
  title: string;
  description?: string;
  parent?: "services";
  children?: ReactNode;
  visual?: ReactNode;
};

export function PageIntro({title, description, parent, children, visual}: PageIntroProps) {
  // Breadcrumb JSON-LD lives in each route's head() metadata (built with
  // getBreadcrumbItems over canonical paths, so item URLs always equal the
  // page canonicals); this component renders only the visible trail.
  return (
    <header className="page-intro">
      <div className="site-width">
        <nav className="breadcrumbs" aria-label={m.breadcrumbs_label()}>
          <Link to="/">{m.breadcrumbs_home()}</Link>
          <ChevronRight size={13} aria-hidden="true" />
          {parent === "services" && (
            <>
              <Link to="/services">{m.breadcrumbs_services()}</Link>
              <ChevronRight size={13} aria-hidden="true" />
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
        <div className="page-intro-body">
          <div>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
            {children}
          </div>
          {visual && <div className="page-intro-visual">{visual}</div>}
        </div>
      </div>
    </header>
  );
}
