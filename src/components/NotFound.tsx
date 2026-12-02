import {ArrowRight} from "lucide-react";
import {Link} from "@tanstack/react-router";

export function NotFound() {
  return (
    <div className="site-width not-found">
      <h1>Страница не найдена</h1>
      <Link to="/services" className="text-link">
        Перейти к услугам <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
