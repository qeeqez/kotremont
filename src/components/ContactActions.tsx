import {ArrowUpRight, Phone} from "lucide-react";
import {contact} from "@/config/content";
import {m} from "@/paraglide/messages.js";
import whatsapp from "@/assets/whatsapp.svg";
import telegram from "@/assets/telegram.svg";

export function getContactChannels() {
  return [
    {label: "WhatsApp", href: contact.whatsapp, description: m.contact_messenger_description(), icon: whatsapp},
    {label: "Telegram", href: contact.telegram, description: m.contact_messenger_description(), icon: telegram},
  ];
}

export function WhatsAppLink({message}: {message?: string}) {
  const href = message ? contact.whatsapp + "?text=" + encodeURIComponent(message) : contact.whatsapp;
  return (
    <a className="action action-accent" href={href}>
      {m.contact_whatsapp_cta()}
      <ArrowUpRight size={19} aria-hidden="true" />
    </a>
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
          <strong>{contact.phone}</strong>
        </span>
        <ArrowUpRight size={22} aria-hidden="true" />
      </a>
      {getContactChannels().map(({label, href, description, icon}) => (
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
        <div className="banner-actions">
          <WhatsAppLink />
          <a className="text-link" href={contact.telephone}>
            <Phone size={17} aria-hidden="true" /> {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
