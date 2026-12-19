import {ArrowDown, ArrowRight, ChevronDown} from "lucide-react";
import {Link, createFileRoute, notFound} from "@tanstack/react-router";
import {NotFound} from "@/components/NotFound";
import {PageIntro} from "@/components/PageIntro";
import {PrimaryInquiry, WhatsAppLink} from "@/components/ContactActions";
import {ContentImage} from "@/components/ContentImage";
import type {Service} from "@/config/services";
import {createSeoMetadata, getBreadcrumbItems, getBreadcrumbStructuredData, getNotFoundSeo, serializeJsonLd} from "@/lib/seo";
import {getServiceStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/services_/$category")({
  loader: async ({params}) => {
    const {getServiceBySlug} = await import("@/config/services");
    const service = getServiceBySlug(params.category);
    if (!service) throw notFound();
    return service;
  },
  head: ({loaderData}) => {
    if (!loaderData) return getNotFoundSeo();
    const seo = createSeoMetadata({
      title: loaderData.searchTitle,
      description: loaderData.description,
      path: "/services/" + loaderData.slug,
    });
    const preloadHero = {
      rel: "preload",
      as: "image",
      type: "image/avif",
      imageSrcSet: getIllustrationSources(loaderData.illustration.src, 360, 1080).avifSrcSet,
      imageSizes: serviceSizes,
      fetchPriority: "high" as const,
    };
    return {
      ...seo,
      links: [...seo.links, preloadHero],
      ...(import.meta.env.SSR
        ? {
            scripts: [
              {type: "application/ld+json", children: serializeJsonLd(getServiceStructuredData(loaderData))},
              {
                type: "application/ld+json",
                children: serializeJsonLd(
                  getBreadcrumbStructuredData(
                    getBreadcrumbItems({name: loaderData.title, path: "/services/" + loaderData.slug}, "services")
                  )
                ),
              },
            ],
          }
        : {}),
    };
  },
  component: ServiceDetails,
  notFoundComponent: NotFound,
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
        visual={
          <ServiceIllustration image={service.illustration} fullWidth={1080} fullHeight={810} smallWidth={360} fetchPriority="high" />
        }
      >
        <div className="action-row service-intro-actions">
          <PrimaryInquiry message={message} />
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

const serviceSizes = "(max-width: 820px) 90vw, (max-width: 1380px) 42vw, 560px";

function getIllustrationSources(src: string, smallWidth: number, fullWidth: number) {
  const base = src.replace(/\.webp$/, "");
  const small = `${base}-small`;
  return {
    avifSrcSet: `${small}.avif ${smallWidth}w, ${base}.avif ${fullWidth}w`,
    webpSrcSet: `${small}.webp ${smallWidth}w, ${src} ${fullWidth}w`,
  };
}

function ServiceIllustration({
  image,
  loading,
  fetchPriority,
  fullWidth = 960,
  fullHeight = 720,
  smallWidth = 480,
}: {
  image: {src: string; alt: string};
  loading?: "lazy";
  fetchPriority?: "high" | "low" | "auto";
  fullWidth?: number;
  fullHeight?: number;
  smallWidth?: number;
}) {
  const {avifSrcSet, webpSrcSet} = getIllustrationSources(image.src, smallWidth, fullWidth);
  return (
    <ContentImage
      className="service-illustration"
      src={image.src}
      alt={image.alt}
      avifSrcSet={avifSrcSet}
      webpSrcSet={webpSrcSet}
      srcSet={webpSrcSet}
      sizes={serviceSizes}
      width={String(fullWidth)}
      height={String(fullHeight)}
      decoding="async"
      loading={loading}
      fetchPriority={fetchPriority}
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
      <nav className="work-shortcuts" aria-label={m.service_detail_works()}>
        {groups.map(({title}, index) => (
          <a href={`#work-${index + 1}`} key={title}>
            {title}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <div>
        {groups.map(({title, explanation, items, image}, index) => (
          <article className="service-work" key={title} id={`work-${index + 1}`} tabIndex={-1}>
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
