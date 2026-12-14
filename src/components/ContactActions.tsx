import {useEffect, useRef, useState} from "react";
import {whatsAppHref} from "@/lib/whatsapp";
import {ArrowUpRight, Phone} from "lucide-react";
import {contact} from "@/config/content";
import {m} from "@/paraglide/messages.js";
import whatsapp from "@/assets/whatsapp.svg";
import telegram from "@/assets/telegram.svg";

const whatsAppLabel = "WhatsApp";

export function getContactChannels(message?: string) {
  return [
    {label: whatsAppLabel, href: whatsAppHref(contact.whatsapp, message), description: m.contact_messenger_description(), icon: whatsapp},
    {label: "Telegram", href: contact.telegram, description: m.contact_messenger_description(), icon: telegram},
  ];
}

export function WhatsAppLink({message, floating = false}: {message?: string; floating?: boolean}) {
  const label = m.contact_whatsapp_cta();
  return (
    <a
      className={`action action-accent${floating ? " mobile-inquiry" : ""}`}
      href={whatsAppHref(contact.whatsapp, message)}
      aria-label={floating ? label : undefined}
    >
      {floating ? (
        <>
          <img src={whatsapp} width="22" height="22" alt="" />
          {whatsAppLabel}
        </>
      ) : (
        <>
          {label}
          <ArrowUpRight size={19} aria-hidden="true" />
        </>
      )}
    </a>
  );
}

export function PrimaryInquiry({message}: {message: string}) {
  const anchor = useRef<HTMLDivElement>(null);
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const start = anchor.current;
    if (!start || !window.IntersectionObserver) return;
    // Observe the page edges too. A hash or End key jump can skip an
    // entire inline contact panel without ever intersecting it.
    const panels = document.querySelectorAll(".contact-banner, .quote-panel, .site-footer");
    const observer = new IntersectionObserver(() => {
      const pastIntro = start.getBoundingClientRect().bottom <= 0;
      const contactVisible = Array.from(panels).some((panel) => {
        const rect = panel.getBoundingClientRect();
        return rect.y <= window.innerHeight && rect.bottom >= 0;
      });
      setFloating(pastIntro && !contactVisible);
    });
    observer.observe(start);
    const header = document.querySelector(".site-header");
    if (header) observer.observe(header);
    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={anchor} className="primary-inquiry">
      <WhatsAppLink message={message} />
      {floating && <WhatsAppLink message={message} floating />}
    </div>
  );
}

export function ContactOptions() {
  return (
    <div className="contact-options">
      <a className="contact-row" href={contact.telephone}>
        <span className="contact-icon">
          <Phone size={22} aria-hidden="true" />
        </span>
        <span>
          <small>{m.contact_call_label()}</small>
          <strong dir="ltr">{contact.phone}</strong>
        </span>
        <ArrowUpRight size={22} aria-hidden="true" />
      </a>
      {getContactChannels(m.contact_quote_message()).map(({label, href, description, icon}) => (
        <a className="contact-row" key={label} href={href}>
          <span className="contact-icon">
            <img src={icon} width="24" height="24" alt="" />
          </span>
          <span>
            <small>{description}</small>
            <strong>{label}</strong>
          </span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="site-width banner-grid">
        <div>
          <h2>{m.contact_banner_title()}</h2>
          <p>{m.contact_banner_text()}</p>
        </div>
        <div className="action-row banner-actions">
          <WhatsAppLink message={m.contact_quote_message()} />
          <a className="text-link" href={contact.telephone}>
            <Phone size={17} aria-hidden="true" /> <bdi dir="ltr">{contact.phone}</bdi>
          </a>
        </div>
      </div>
    </section>
  );
}
