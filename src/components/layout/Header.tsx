import {Phone} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {contactChannels} from "@/components/ContactActions";
import {brand, contact} from "@/config/content";
import {navigation} from "@/config/navigation";

export function BrandLink() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">
        <img src="/logo.svg" width="48" height="36" alt="" />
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
        <div className="header-contact" role="group" aria-label="Связаться с нами">
          <a className="header-phone" href={contact.telephone} aria-label={"Позвонить " + contact.phone}>
            <Phone size={18} aria-hidden="true" />
            <span>{contact.phone}</span>
          </a>
          <div className="header-messengers">
            {contactChannels.map(({label, href, icon}) => (
              <a href={href} key={label} aria-label={"Написать в " + label} title={label}>
                <img src={icon} width="20" height="20" alt="" />
              </a>
            ))}
          </div>
        </div>
        <nav className="primary-nav" aria-label="Основная навигация">
          {navigation.map(({to, label}) => (
            <Link key={to} to={to} activeOptions={{exact: to === "/"}}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
