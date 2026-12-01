import type {ReactNode} from "react";
import {ChevronRight} from "lucide-react";
import {Link} from "@tanstack/react-router";

type PageIntroProps = {
  title: string;
  description?: string;
  parent?: "services";
  children?: ReactNode;
  visual?: ReactNode;
};

export function PageIntro({title, description, parent, children, visual}: PageIntroProps) {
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
