import {ArrowUpRight, MapPin} from "lucide-react";
import {Link, useRouterState} from "@tanstack/react-router";
import {BrandLink} from "@/components/layout/Header";
import {brand, contact} from "@/config/content";
import {getNavigation} from "@/config/navigation";
import {m} from "@/paraglide/messages.js";
import {getLocale, locales, localizeHref} from "@/paraglide/runtime.js";

function languageName(locale: (typeof locales)[number]) {
  const names = {
    ru: () => m.language_name_ru(),
    tr: () => m.language_name_tr(),
    en: () => m.language_name_en(),
    uk: () => m.language_name_uk(),
    kk: () => m.language_name_kk(),
    ky: () => m.language_name_ky(),
    hy: () => m.language_name_hy(),
    az: () => m.language_name_az(),
    uz: () => m.language_name_uz(),
    tg: () => m.language_name_tg(),
    ar: () => m.language_name_ar(),
    fa: () => m.language_name_fa(),
    de: () => m.language_name_de(),
    be: () => m.language_name_be(),
    ka: () => m.language_name_ka(),
  } as const;
  return names[locale]?.() ?? locale;
}

function LanguageSwitcher() {
  const location = useRouterState({select: (state) => state.location});
  const current = getLocale();
  // Plain anchors (not router Links): switching locales needs a full document
  // navigation so the server middleware resolves the new locale and SSR
  // renders it. Router Links would pass through rewrite.output and get
  // re-localized back to the current locale.
  const hrefFor = (locale: (typeof locales)[number]) => localizeHref(location.href, {locale});
  return (
    <nav className="footer-languages" aria-label={m.footer_language_label()}>
      {locales.map((locale) => {
        if (locale === current) {
          return (
            <span key={locale} aria-current="true" lang={locale}>
              {languageName(locale)}
            </span>
          );
        }
        return (
          <a key={locale} href={hrefFor(locale)} hrefLang={locale} aria-label={languageName(locale)}>
            {languageName(locale)}
          </a>
        );
      })}
    </nav>
  );
}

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
          </div>
          <nav className="footer-links" aria-label={m.footer_nav_label()}>
            {getNavigation().map(({to, label}) => (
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
        <LanguageSwitcher />
        <div className="footer-end">{m.footer_end()}</div>
      </div>
    </footer>
  );
}
