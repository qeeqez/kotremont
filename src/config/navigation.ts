import {m} from "../paraglide/messages.js";

export function getNavigation() {
  return [
    {to: "/", label: m.nav_home()},
    {to: "/services", label: m.nav_services()},
    {to: "/about", label: m.nav_about()},
    {to: "/reviews", label: m.nav_reviews()},
    {to: "/contact", label: m.nav_contact()},
  ] as const;
}
