import {ArrowUpRight} from "lucide-react";
import {createFileRoute} from "@tanstack/react-router";
import {ContactOptions, WhatsAppLink} from "@/components/ContactActions";
import {PageIntro} from "@/components/PageIntro";
import {contact} from "@/config/content";
import {createSeoMetadata, getBreadcrumbItems, getBreadcrumbStructuredData, serializeJsonLd} from "@/lib/seo";
import {getContactPageStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...createSeoMetadata({
      title: m.seo_contact_title(),
      description: m.seo_contact_description(),
      path: "/contact",
    }),
    ...(import.meta.env.SSR
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: serializeJsonLd(getBreadcrumbStructuredData(getBreadcrumbItems({name: m.contact_intro_title(), path: "/contact"}))),
            },
            {
              type: "application/ld+json",
              children: serializeJsonLd(getContactPageStructuredData()),
            },
          ],
        }
      : {}),
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageIntro title={m.contact_intro_title()} description={m.contact_intro_description()} />
      <div className="site-width section-block page-grid contact-grid">
        <section aria-labelledby="contact-channels">
          <h2 className="content-heading" id="contact-channels">
            {m.contact_channels_title()}
          </h2>
          <ContactOptions />
          <p className="contact-note">{m.contact_note()}</p>
        </section>
        <aside className="dark-panel contact-quote" aria-labelledby="contact-quote-title">
          <h2 id="contact-quote-title">{m.contact_quote_title()}</h2>
          <ul>
            <li>{m.contact_quote_item1()}</li>
            <li>{m.contact_quote_item2()}</li>
            <li>{m.contact_quote_item3()}</li>
            <li>{m.contact_quote_item4()}</li>
          </ul>
          <p>{m.contact_quote_hint()}</p>
          <WhatsAppLink message={m.contact_quote_message()} />
        </aside>
        <dl className="company-terms contact-terms">
          <div>
            <dt>{m.service_area_exclusivity_title()}</dt>
            <dd>
              {m.service_area_exclusivity_text()}
              <div dir="ltr">
                <a className="text-link" href={contact.googleMapsCid}>
                  {contact.address} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </dd>
          </div>
        </dl>
      </div>
    </>
  );
}
