import {Phone} from "lucide-react";
import {Link} from "@tanstack/react-router";
import LogoMark from "@/assets/logo.svg?component";
import {getContactChannels} from "@/components/ContactActions";
import {brand, contact} from "@/config/content";
import {getNavigation} from "@/config/navigation";
import {m} from "@/paraglide/messages.js";

export function BrandLink() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">
        <LogoMark width={48} height={36} aria-hidden="true" />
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
        <nav className="primary-nav" aria-label={m.header_nav_label()}>
          {getNavigation().map(({to, label}) => (
            <Link key={to} to={to} activeOptions={{exact: to === "/"}}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-contact" role="group" aria-label={m.header_contact_group()}>
          <a className="header-phone" href={contact.telephone} aria-label={m.header_call_aria({phone: contact.phone})}>
            <Phone size={18} aria-hidden="true" />
            <span>{contact.phone}</span>
          </a>
          <div className="header-messengers">
            {getContactChannels().map(({label, href, icon}) => (
              <a href={href} key={label} aria-label={m.header_write_aria({label})} title={label}>
                <img src={icon} width="20" height="20" alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
