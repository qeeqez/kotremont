import {ArrowUpRight, MapPin} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {BrandLink} from "@/components/layout/Header";
import {brand, contact} from "@/config/content";
import {navigation} from "@/config/navigation";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandLink />
            <p>
              <MapPin size={17} aria-hidden="true" /> {brand.city}, {brand.country}
            </p>
          </div>
          <nav className="footer-links" aria-label="Навигация в подвале">
            {navigation.map(({to, label}) => (
              <Link key={to} to={to} activeOptions={{exact: to === "/"}}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <a className="footer-phone" href={contact.telephone}>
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
            </div>
          </div>
        </div>
        <div className="footer-end">© Кот Ремонт</div>
      </div>
    </footer>
  );
}
