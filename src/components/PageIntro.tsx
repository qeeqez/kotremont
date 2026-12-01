import type {ReactNode} from "react";
import {ChevronRight} from "lucide-react";
import {Link, useLocation} from "@tanstack/react-router";
import {siteUrl} from "@/lib/seo";
import {m} from "@/paraglide/messages.js";
import {localizeHref} from "@/paraglide/runtime.js";

type PageIntroProps = {
  title: string;
  description?: string;
  parent?: "services";
  children?: ReactNode;
  visual?: ReactNode;
};

export function PageIntro({title, description, parent, children, visual}: PageIntroProps) {
  const pathname = useLocation({select: (location) => location.pathname});
  const absolute = (path: string) => new URL(localizeHref(path), siteUrl).toString();
  const breadcrumbItems = [
    {name: m.breadcrumbs_home(), item: absolute("/")},
    ...(parent === "services" ? [{name: m.breadcrumbs_services(), item: absolute("/services")}] : []),
    {name: title, item: absolute(pathname)},
  ];
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map(({name, item}, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };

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
        <script type="application/ld+json">{JSON.stringify(breadcrumbStructuredData)}</script>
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
