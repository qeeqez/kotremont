import {ArrowRight} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {PageIntro} from "@/components/PageIntro";
import {PopularTasks} from "@/components/PopularTasks";
import {ServiceDirectory} from "@/components/ServiceDirectory";
import {repairScopeAnchors} from "@/config/content";
import {createSeoMetadata, getBreadcrumbItems, getBreadcrumbStructuredData, serializeJsonLd} from "@/lib/seo";
import {getServicesPageStructuredData} from "@/lib/seo-structured";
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
            {
              type: "application/ld+json",
              children: serializeJsonLd(getServicesPageStructuredData()),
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

function getScopeComparisonRows() {
  return [
    {
      label: m.services_compare_row_scope(),
      values: [m.services_compare_cosmetic_scope(), m.services_compare_capital_scope(), m.services_compare_single_scope()],
    },
    {
      label: m.services_compare_row_utilities(),
      values: [m.services_compare_cosmetic_utilities(), m.services_compare_capital_utilities(), m.services_compare_single_utilities()],
    },
    {
      label: m.services_compare_row_materials(),
      values: [m.services_compare_shared_materials(), m.services_compare_shared_materials(), m.services_compare_shared_materials()],
    },
    {
      label: m.services_compare_row_estimate(),
      values: [m.services_compare_cosmetic_estimate(), m.services_compare_capital_estimate(), m.services_compare_single_estimate()],
    },
    {
      label: m.services_compare_row_warranty(),
      values: [m.services_compare_shared_warranty(), m.services_compare_shared_warranty(), m.services_compare_shared_warranty()],
    },
  ];
}

function ScopeComparisonTable() {
  return (
    <div className="scope-table-wrap">
      <table className="scope-table">
        <thead>
          <tr>
            <th scope="col">{m.services_compare_col_aspect()}</th>
            <th scope="col">{m.services_scope_cosmetic_title()}</th>
            <th scope="col">{m.services_scope_capital_title()}</th>
            <th scope="col">{m.services_scope_single_title()}</th>
          </tr>
        </thead>
        <tbody>
          {getScopeComparisonRows().map(({label, values}) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, index) => (
                <td key={`${label}-${index}`}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RepairScopeGuide() {
  return (
    <section className="tinted-section" aria-labelledby="repair-scope-title">
      <div className="site-width section-block scope-section">
        <div className="catalog-layout">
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
        <ScopeComparisonTable />
      </div>
    </section>
  );
}
