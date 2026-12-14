import {Check, Languages, Search, X} from "lucide-react";
import {useRouterState} from "@tanstack/react-router";
import {useState} from "react";
import {languageEnglishNames} from "@/config/identifiers";
import {normalizeLocalizedHref} from "@/lib/seo";
import {m} from "@/paraglide/messages.js";
import {getLocale, locales} from "@/paraglide/runtime.js";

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

function LanguageNoscriptFallback({href}: {href: string}) {
  return (
    <noscript>
      <ul className="footer-languages-noscript">
        {sortedLocales.map((locale) => (
          <li key={locale}>
            <a href={normalizeLocalizedHref(href, locale)} lang={locale} {...{hreflang: locale}}>
              {languageName(locale)}
            </a>
          </li>
        ))}
      </ul>
    </noscript>
  );
}

export function LanguageDialog() {
  const href = useRouterState({select: (state) => state.location.href});
  const [query, setQuery] = useState("");
  const current = getLocale();
  return (
    <>
      <LanguageNoscriptFallback href={href} />
      <dialog
        id="language-dialog"
        className="language-dialog"
        aria-labelledby="language-dialog-title"
        closedby="any"
        onClose={() => setQuery("")}
      >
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
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder={m.language_dialog_search()}
            aria-label={m.language_dialog_search()}
          />
        </div>
        <LanguageList query={query} current={current} href={href} />
      </dialog>
    </>
  );
}

export function LanguageButton({compact = false}: {compact?: boolean}) {
  const current = getLocale();

  function open(trigger: HTMLButtonElement) {
    trigger.focus({preventScroll: true});
    const dialog = document.querySelector<HTMLDialogElement>("#language-dialog");
    dialog?.showModal();
    dialog?.querySelector(".language-current")?.scrollIntoView({block: "nearest"});
    dialog?.querySelector("input")?.focus({preventScroll: true});
  }

  return (
    <button
      type="button"
      className={compact ? "header-language" : "footer-language-button"}
      onClick={(event) => open(event.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${m.language_dialog_title()}: ${languageName(current)}`}
    >
      <Languages size={18} aria-hidden="true" />
      <span>{compact ? current.toUpperCase() : languageName(current)}</span>
    </button>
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
          <li key={locale} className="language-current-cell">
            <span className="language-option language-current" aria-current="true" lang={locale}>
              <span className="language-native" dir="auto">
                {languageName(locale)}
              </span>
              <span className="language-english">{languageEnglishNames[locale]}</span>
              <Check size={18} aria-hidden="true" />
            </span>
          </li>
        ) : (
          <li key={locale}>
            <a className="language-option" href={normalizeLocalizedHref(href, locale)} lang={locale} {...{hreflang: locale}}>
              <span className="language-native" dir="auto">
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
