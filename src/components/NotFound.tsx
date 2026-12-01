import {ArrowRight} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {m} from "@/paraglide/messages.js";

export function NotFound() {
  return (
    <div className="site-width not-found">
      <h1>{m.notfound_title()}</h1>
      <Link to="/services" className="text-link">
        {m.notfound_cta()} <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
