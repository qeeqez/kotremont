import {ArrowUpRight, Check, Languages, MapPin, Search, X} from "lucide-react";
import {Link, useRouterState} from "@tanstack/react-router";
import {useRef, useState, type RefObject} from "react";
import {BrandLink} from "@/components/layout/Header";
import {brand, contact} from "@/config/content";
import {getNavigation} from "@/config/navigation";
import {languageEnglishNames} from "@/config/identifiers";
import {normalizeLocalizedHref} from "@/lib/seo";
import {m} from "@/paraglide/messages.js";
import {getLocale, getTextDirection, locales} from "@/paraglide/runtime.js";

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
    tk: () => m.language_name_tk(),
    lt: () => m.language_name_lt(),
    no: () => m.language_name_no(),
    sv: () => m.language_name_sv(),
    da: () => m.language_name_da(),
    fi: () => m.language_name_fi(),
    nl: () => m.language_name_nl(),
    pl: () => m.language_name_pl(),
    zh: () => m.language_name_zh(),
  } as const;
  return names[locale]?.() ?? locale;
}

const sortedLocales = [...locales].sort((first, second) =>
  (languageEnglishNames[first] ?? first).localeCompare(languageEnglishNames[second] ?? second)
);

function LanguageNoscriptFallback() {
  return (
    <noscript>
      <ul className="footer-languages-noscript">
        {sortedLocales.map((locale) => (
          <li key={locale}>
            <a href={normalizeLocalizedHref("/", locale)} lang={locale} {...{hreflang: locale}}>
              {languageName(locale)}
            </a>
          </li>
        ))}
      </ul>
    </noscript>
  );
}

function LanguageDialog({
  dialog,
  searchField,
  query,
  setQuery,
  current,
  href,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  searchField: RefObject<HTMLInputElement | null>;
  query: string;
  setQuery: (value: string) => void;
  current: (typeof locales)[number];
  href: string;
}) {
  return (
    <dialog ref={dialog} className="language-dialog" aria-labelledby="language-dialog-title" closedby="any" onClose={() => setQuery("")}>
      <div className="language-dialog-header">
        <h2 id="language-dialog-title">{m.language_dialog_title()}</h2>
        <form method="dialog">
          <button type="submit" className="language-dialog-close" aria-label={m.language_dialog_close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </form>
      </div>
      <div className="language-search">
        <Search size={18} aria-hidden="true" />
        <input
          ref={searchField}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder={m.language_dialog_search()}
          aria-label={m.language_dialog_search()}
        />
      </div>
      <LanguageList query={query} current={current} href={href} />
    </dialog>
  );
}

function LanguageSwitcher() {
  const dialog = useRef<HTMLDialogElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const location = useRouterState({select: (state) => state.location});
  const [query, setQuery] = useState("");
  const current = getLocale();

  function open() {
    setQuery("");
    dialog.current?.showModal();
    dialog.current?.querySelector(".language-current")?.scrollIntoView({block: "center"});
    searchField.current?.focus({preventScroll: true});
  }

  return (
    <>
      <button
        type="button"
        className="footer-language-button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`${m.language_dialog_title()}: ${languageName(current)}`}
      >
        <Languages size={17} aria-hidden="true" />
        <span>{languageName(current)}</span>
      </button>
      <LanguageNoscriptFallback />
      <LanguageDialog dialog={dialog} searchField={searchField} query={query} setQuery={setQuery} current={current} href={location.href} />
    </>
  );
}

function LanguageList({query, current, href}: {query: string; current: (typeof locales)[number]; href: string}) {
  const normalized = query.trim().toLowerCase();
  const visible = sortedLocales.filter((locale) => {
    if (!normalized) return true;
    return languageName(locale).toLowerCase().includes(normalized) || languageEnglishNames[locale].toLowerCase().includes(normalized);
  });
  if (visible.length === 0) return <p className="language-empty">{m.language_dialog_empty()}</p>;
  return (
    <ul className="language-grid">
      {visible.map((locale) =>
        locale === current ? (
          <li key={locale}>
            <span className="language-option language-current" aria-current="true" lang={locale}>
              <span className="language-native" dir={getTextDirection()}>
                {languageName(locale)}
              </span>
              <span className="language-english">{languageEnglishNames[locale]}</span>
              <Check size={18} aria-hidden="true" />
            </span>
          </li>
        ) : (
          <li key={locale}>
            <a className="language-option" href={normalizeLocalizedHref(href, locale)} lang={locale} {...{hreflang: locale}}>
              <span className="language-native" dir={getTextDirection()}>
                {languageName(locale)}
              </span>
              <span className="language-english">{languageEnglishNames[locale]}</span>
            </a>
          </li>
        )
      )}
    </ul>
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
              <a href={contact.googleMaps}>
                Google Maps <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-end">
          <span>{m.footer_end()}</span>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
