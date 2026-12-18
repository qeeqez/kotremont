import {ArrowRight} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {PageIntro} from "@/components/PageIntro";
import {PopularTasks} from "@/components/PopularTasks";
import {ServiceDirectory} from "@/components/ServiceDirectory";
import {repairScopeAnchors} from "@/config/content";
import {createSeoMetadata, getBreadcrumbItems, getBreadcrumbStructuredData, serializeJsonLd} from "@/lib/seo";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/services")({
  head: () => ({
    ...createSeoMetadata({
      title: m.seo_services_title(),
      description: m.seo_services_description(),
      path: "/services",
    }),
    ...(import.meta.env.SSR
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: serializeJsonLd(
                getBreadcrumbStructuredData(getBreadcrumbItems({name: m.services_intro_title(), path: "/services"}))
              ),
            },
          ],
        }
      : {}),
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro title={m.services_intro_title()} description={m.services_intro_description()} />
      <section className="site-width section-block directory-section" aria-labelledby="service-categories">
        <div className="catalog-heading">
          <h2 id="service-categories">{m.services_catalog_title()}</h2>
        </div>
        <ServiceDirectory />
      </section>
      <PopularTasks />
      <RepairScopeGuide />
    </>
  );
}

function RepairScopeGuide() {
  return (
    <section className="tinted-section" aria-labelledby="repair-scope-title">
      <div className="site-width section-block catalog-layout">
        <div className="catalog-heading">
          <h2 id="repair-scope-title">{m.services_scope_title()}</h2>
        </div>
        <dl className="company-terms">
          <div id={repairScopeAnchors.cosmetic}>
            <dt>{m.services_scope_cosmetic_title()}</dt>
            <dd>
              {m.services_scope_cosmetic_text()}
              <div>
                <Link className="text-link" to="/services/$category" params={{category: "interior"}}>
                  {m.services_scope_cosmetic_cta()} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </dd>
          </div>
          <div id={repairScopeAnchors.capital}>
            <dt>{m.services_scope_capital_title()}</dt>
            <dd>
              {m.services_scope_capital_text()}
              <div>
                <Link className="text-link" to="/contact">
                  {m.services_scope_capital_cta()} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </dd>
          </div>
          <div>
            <dt>{m.services_scope_single_title()}</dt>
            <dd>
              {m.services_scope_single_text()}
              <div>
                <Link className="text-link" to="/services/$category" params={{category: "handyman"}}>
                  {m.services_scope_single_cta()} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
