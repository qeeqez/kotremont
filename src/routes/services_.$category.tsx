import {ArrowDown, ArrowRight, ChevronDown} from "lucide-react";
import {Link, createFileRoute, notFound} from "@tanstack/react-router";
import {PageIntro} from "@/components/PageIntro";
import {WhatsAppLink} from "@/components/ContactActions";
import {ContentImage} from "@/components/ContentImage";
import {getServiceBySlug, type Service} from "@/config/services";
import {createSeoMetadata} from "@/lib/seo";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/services_/$category")({
  loader: ({params}) => {
    const service = getServiceBySlug(params.category);
    if (!service) throw notFound();
    return service;
  },
  head: ({loaderData}) => {
    if (!loaderData) return {};
    return createSeoMetadata({
      title: loaderData.searchTitle,
      description: loaderData.description,
      path: "/services/" + loaderData.slug,
    });
  },
  component: ServiceDetails,
});

function ServiceDetails() {
  const service = Route.useLoaderData();
  const message = m.service_whatsapp_template({shortTitle: service.shortTitle});
  return (
    <>
      <PageIntro
        title={service.title}
        description={service.intro}
        parent="services"
        visual={<ServiceIllustration image={service.illustration} />}
      >
        <div className="service-intro-actions">
          <WhatsAppLink message={message} />
          <a className="text-link" href="#service-works">
            {m.service_detail_works()} <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </PageIntro>
      <ServiceScope groups={service.groups} />
      <div className="site-width section-block service-reading">
        <ServiceExamples examples={service.examples} />
        <ServiceQuote tips={service.quote} message={message} />
        <ServiceQuestions questions={service.questions} />
      </div>
      <div className="site-width service-back">
        <RelatedServices related={service.related} />
        <Link className="text-link" to="/services">
          {m.service_detail_all_services()} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

function RelatedServices({related}: {related: Service["related"]}) {
  return (
    <nav className="service-related" aria-labelledby="service-related-title">
      <h2 className="content-heading" id="service-related-title">
        {m.service_detail_related()}
      </h2>
      <ul>
        {related.map(({slug, label}) => (
          <li key={slug}>
            <Link className="text-link" to="/services/$category" params={{category: slug}}>
              {label} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ServiceIllustration({image, loading}: {image: {src: string; alt: string}; loading?: "lazy"}) {
  return (
    <ContentImage
      className="service-illustration"
      src={image.src}
      alt={image.alt}
      width="1080"
      height="810"
      decoding="async"
      loading={loading}
    />
  );
}

function ServiceExamples({examples}: {examples: Service["examples"]}) {
  return (
    <section aria-labelledby="service-examples-title">
      <h2 className="content-heading" id="service-examples-title">
        {m.service_detail_examples()}
      </h2>
      {examples.map(({title, description}) => (
        <div className="work-group" key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      ))}
    </section>
  );
}

function ServiceScope({groups}: {groups: Service["groups"]}) {
  return (
    <section className="site-width service-scope" id="service-works" aria-labelledby="service-works-title">
      <h2 className="content-heading" id="service-works-title">
        {m.service_detail_scope_title()}
      </h2>
      <div>
        {groups.map(({title, explanation, items, image}) => (
          <article className="service-work" key={title}>
            <ServiceIllustration image={image} loading="lazy" />
            <div className="service-work-copy">
              <h3>{title}</h3>
              <p>{explanation}</p>
              <ul className="work-items">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ServiceQuestions({questions}: {questions: Service["questions"]}) {
  return (
    <section className="service-questions" aria-labelledby="service-questions-title">
      <h2 className="content-heading" id="service-questions-title">
        {m.service_detail_questions()}
      </h2>
      {questions.map(({question, answer}) => (
        <details key={question}>
          <summary>
            {question}
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}

function ServiceQuote({tips, message}: {tips: Service["quote"]; message: string}) {
  return (
    <aside className="dark-panel quote-panel" aria-labelledby="service-quote-title">
      <h2 id="service-quote-title">{m.service_detail_quote_title()}</h2>
      <ul>
        {tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
      <WhatsAppLink message={message} />
      <Link className="text-link" to="/contact">
        {m.service_detail_quote_contact()} <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </aside>
  );
}
