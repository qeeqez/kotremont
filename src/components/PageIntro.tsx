import type {ReactNode} from "react";
import {ChevronRight} from "lucide-react";
import {Link, useLocation} from "@tanstack/react-router";
import {siteUrl} from "@/lib/seo";

type PageIntroProps = {
  title: string;
  description?: string;
  parent?: "services";
  children?: ReactNode;
  visual?: ReactNode;
};

export function PageIntro({title, description, parent, children, visual}: PageIntroProps) {
  const pathname = useLocation({select: (location) => location.pathname});
  const breadcrumbItems = [
    {name: "Главная", item: new URL("/", siteUrl).toString()},
    ...(parent === "services" ? [{name: "Услуги", item: new URL("/services", siteUrl).toString()}] : []),
    {name: title, item: new URL(pathname, siteUrl).toString()},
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
        <nav className="breadcrumbs" aria-label="Путь к странице">
          <Link to="/">Главная</Link>
          <ChevronRight size={13} aria-hidden="true" />
          {parent === "services" && (
            <>
              <Link to="/services">Услуги</Link>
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
