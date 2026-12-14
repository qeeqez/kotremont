import {ArrowUpRight, MapPin} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {BrandLink} from "@/components/layout/Header";
import {LanguageButton, LanguageDialog} from "@/components/layout/LanguageSwitcher";
import {brand, contact} from "@/config/content";
import {getNavigation} from "@/config/navigation";
import {m} from "@/paraglide/messages.js";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandLink />
            <p>
              <MapPin size={17} aria-hidden="true" /> {m.footer_location({city: brand.city, country: brand.country})}
            </p>
            <p>{contact.address}</p>
          </div>
          <nav className="footer-links" aria-label={m.footer_nav_label()}>
            {getNavigation().map(({to, label}) => (
              <Link key={to} to={to} activeOptions={{exact: to === "/"}}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <a dir="ltr" className="footer-phone" href={contact.telephone}>
              {contact.phone}
            </a>
            <div className="footer-socials">
              <a href={contact.whatsapp}>
                WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={contact.telegram}>
                Telegram <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={contact.instagram}>
                Instagram <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={contact.googleMaps}>
                Google Maps <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-end">
          <span>{m.footer_end()}</span>
          <LanguageButton />
          <LanguageDialog />
        </div>
      </div>
    </footer>
  );
}
