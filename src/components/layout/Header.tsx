import type {KeyboardEvent} from "react";
import {LanguageButton} from "./LanguageSwitcher";
import {Menu, Phone, X} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {getContactChannels} from "@/components/ContactActions";
import {brandAssets} from "@/config/brand";
import {brand, contact} from "@/config/content";
import {getNavigation} from "@/config/navigation";
import {m} from "@/paraglide/messages.js";

export function BrandLink() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">
        <img src={brandAssets.logo} width="48" height="36" fetchPriority="low" alt="" />
      </span>
      <span>{brand.name}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="site-width header-grid">
        <BrandLink />
        <Navigation />
        <div className="header-contact" role="group" aria-label={m.header_contact_group()}>
          <a className="header-phone" href={contact.telephone} aria-label={m.header_call_aria({phone: contact.phone})}>
            <Phone size={18} aria-hidden="true" />
            <span dir="ltr">{contact.phone}</span>
          </a>
          <div className="header-messengers">
            {getContactChannels().map(({label, href, icon}) => (
              <a href={href} key={label} aria-label={m.header_write_aria({label})} title={label}>
                <img src={icon} width="20" height="20" alt="" />
              </a>
            ))}
          </div>
        </div>
        <LanguageButton compact />
        <details className="mobile-menu">
          <summary onKeyDown={dismissMenu} aria-label={m.header_nav_label()}>
            <Menu size={23} aria-hidden="true" />
            <X size={23} aria-hidden="true" />
          </summary>
          <Navigation />
        </details>
      </div>
    </header>
  );
}

function dismissMenu(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== "Escape") return;
  const menu = event.currentTarget.closest("details");
  if (!menu?.open) return;
  menu.open = false;
  menu.querySelector("summary")?.focus();
}

function Navigation() {
  return (
    <nav className="primary-nav" aria-label={m.header_nav_label()}>
      {getNavigation().map(({to, label}) => (
        <Link
          onKeyDown={dismissMenu}
          onClick={(event) => {
            const menu = event.currentTarget.closest("details");
            if (menu) menu.open = false;
          }}
          key={to}
          to={to}
          activeOptions={{exact: to === "/"}}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
