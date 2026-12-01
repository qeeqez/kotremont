import {ArrowUpRight, Phone} from "lucide-react";
import {contact} from "@/config/content";
import whatsapp from "@/assets/whatsapp.svg";
import telegram from "@/assets/telegram.svg";

export const contactChannels = [
  {label: "WhatsApp", href: contact.whatsapp, description: "Написать в мессенджере", icon: whatsapp},
  {label: "Telegram", href: contact.telegram, description: "Написать в мессенджере", icon: telegram},
];

export function WhatsAppLink({message}: {message?: string}) {
  const href = message ? contact.whatsapp + "?text=" + encodeURIComponent(message) : contact.whatsapp;
  return (
    <a className="action action-accent" href={href}>
      Написать в WhatsApp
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
          <small>Позвонить</small>
          <strong>{contact.phone}</strong>
        </span>
        <ArrowUpRight size={22} aria-hidden="true" />
      </a>
      {contactChannels.map(({label, href, description, icon}) => (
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
          <h2>Обсудим ваш ремонт?</h2>
          <p>Расскажите о задаче, чтобы обсудить выезд и смету.</p>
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
