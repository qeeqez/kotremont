import {ArrowRight, ArrowUpRight} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {PropertyStrip} from "@/components/CompanyDetails";
import {PageIntro} from "@/components/PageIntro";
import {getCompanyTerms, contact} from "@/config/content";
import {createSeoMetadata, getBreadcrumbItems, getBreadcrumbStructuredData, serializeJsonLd} from "@/lib/seo";
import {getAboutPageStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...createSeoMetadata({title: m.seo_about_title(), description: m.seo_about_description(), path: "/about"}),
    ...(import.meta.env.SSR
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: serializeJsonLd(getBreadcrumbStructuredData(getBreadcrumbItems({name: m.about_intro_title(), path: "/about"}))),
            },
            {
              type: "application/ld+json",
              children: serializeJsonLd(getAboutPageStructuredData()),
            },
          ],
        }
      : {}),
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro title={m.about_intro_title()} description={m.about_intro_description()} />
      <PropertyStrip />
      <div className="site-width section-block guidance-grid">
        <section aria-labelledby="about-scope">
          <h2 className="content-heading" id="about-scope">
            {m.about_scope_title()}
          </h2>
          <p>{m.about_scope_p1()}</p>
          <p>{m.about_scope_p2()}</p>
          <Link className="text-link" to="/services">
            {m.about_scope_cta()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
        <section aria-labelledby="about-visit">
          <h2 className="content-heading" id="about-visit">
            {m.about_visit_title()}
          </h2>
          <ol className="consult-steps">
            <li>{m.about_visit_step1()}</li>
            <li>{m.about_visit_step2()}</li>
            <li>{m.about_visit_step3()}</li>
          </ol>
          <Link className="text-link" to="/contact">
            {m.about_visit_cta()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
      <CompanyTerms />
      <WarrantySection />
      <LanguagesSection />
    </>
  );
}

function WarrantySection() {
  const items = [
    {title: m.about_warranty_scope_title(), text: m.about_warranty_scope_text()},
    {title: m.about_warranty_confirm_title(), text: m.about_warranty_confirm_text()},
    {title: m.about_warranty_materials_title(), text: m.about_warranty_materials_text()},
    {title: m.about_warranty_payment_title(), text: m.about_warranty_payment_text()},
  ];
  return (
    <section className="site-width section-block about-section" id="warranty" aria-labelledby="about-warranty-title">
      <h2 className="content-heading" id="about-warranty-title">
        {m.about_warranty_title()}
      </h2>
      <p className="about-section-lead">{m.about_warranty_intro()}</p>
      <dl className="about-detail-grid about-detail-grid-2">
        {items.map(({title, text}) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <div className="action-row about-warranty-actions">
        <Link className="action action-accent" to="/contact">
          {m.about_warranty_contact_cta()} <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link className="text-link" to="/services">
          {m.about_warranty_services_cta()} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function LanguagesSection() {
  const items = [
    {title: m.about_languages_spoken_title(), text: m.about_languages_spoken_text()},
    {title: m.about_languages_cis_title(), text: m.about_languages_cis_text()},
    {title: m.about_languages_eu_title(), text: m.about_languages_eu_text()},
  ];
  return (
    <section className="about-section-divider about-section" id="languages" aria-labelledby="about-languages-title">
      <div className="site-width section-block">
        <h2 className="content-heading" id="about-languages-title">
          {m.about_languages_title()}
        </h2>
        <p className="about-section-lead">{m.about_languages_intro()}</p>
        <dl className="about-detail-grid about-detail-grid-3">
          {items.map(({title, text}) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CompanyTerms() {
  return (
    <section className="tinted-section" aria-labelledby="company-terms">
      <div className="site-width section-block page-grid">
        <div>
          <h2 className="content-heading" id="company-terms">
            {m.about_terms_title()}
          </h2>
          <dl className="company-terms">
            <div>
              <dt>{m.service_area_exclusivity_title()}</dt>
              <dd>{m.service_area_exclusivity_text()}</dd>
            </div>
            {getCompanyTerms().map(({title, description}) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="dark-panel proof-panel" aria-labelledby="about-proof-title">
          <h2 id="about-proof-title">{m.about_proof_title()}</h2>
          <a className="text-link" href={contact.instagram}>
            {m.about_proof_instagram()} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="text-link" href={contact.googleMapsCid}>
            Google Maps <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <Link className="text-link" to="/reviews">
            {m.about_proof_reviews()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </section>
  );
}
