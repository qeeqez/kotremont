import {ArrowRight, ArrowUpRight, MapPin, Check, Quote} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {RepairNavigation} from "@/components/RepairNavigation";
import {ContentImage} from "@/components/ContentImage";
import {ContactBanner, PrimaryInquiry} from "@/components/ContactActions";
import {ServiceDirectory} from "@/components/ServiceDirectory";
import {PopularTasks} from "@/components/PopularTasks";
import {AntalyaScenarios, HomeFaq} from "@/components/HomeSeoSections";
import {brand, contact} from "@/config/content";
import {getFeaturedReviews, reviewAnchor} from "@/config/reviews";
import {getHomeSeo, serializeJsonLd} from "@/lib/seo";
import {getHomeFaqStructuredData, getHomePageStructuredData, getWebsiteStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";
import {baseLocale, getLocale} from "@/paraglide/runtime.js";

const heroSizes = "(max-width: 820px) 90vw, (max-width: 1380px) 42vw, 560px";
const heroAvifSrcSet =
  "/services-media/renovation-hero-small.avif 640w, /services-media/renovation-hero-medium.avif 720w, /services-media/renovation-hero.avif 1080w";
const heroWebpSrcSet =
  "/services-media/renovation-hero-small.webp 640w, /services-media/renovation-hero-medium.webp 720w, /services-media/renovation-hero.webp 1080w";

export const Route = createFileRoute("/")({
  head: () => {
    const seo = getHomeSeo();
    const preloadHero = {
      rel: "preload",
      as: "image",
      type: "image/avif",
      imageSrcSet: heroAvifSrcSet,
      imageSizes: heroSizes,
      fetchPriority: "high" as const,
    };
    const links = [...seo.links, preloadHero];
    if (!import.meta.env.SSR) return {...seo, links};
    const scripts = [
      ...(getLocale() === baseLocale ? [{type: "application/ld+json", children: serializeJsonLd(getWebsiteStructuredData())}] : []),
      {type: "application/ld+json", children: serializeJsonLd(getHomePageStructuredData())},
      {type: "application/ld+json", children: serializeJsonLd(getHomeFaqStructuredData())},
    ];
    return {
      ...seo,
      links,
      scripts,
    };
  },
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <section className="site-width section-block directory-section" aria-labelledby="home-services">
        <div className="catalog-heading">
          <h2 id="home-services">{m.home_services_heading()}</h2>
          <p className="home-services-intro">{m.home_services_intro()}</p>
        </div>
        <ServiceDirectory />
      </section>
      <ReviewHighlights />
      <PopularTasks />
      <AntalyaScenarios />
      <EstimateGuide />
      <ServiceArea />
      <HomeFaq />
      <ContactBanner />
    </>
  );
}

function ServiceArea() {
  return (
    <section className="site-width section-block catalog-layout" id="service-area" aria-labelledby="service-area-title">
      <div className="catalog-heading">
        <h2 id="service-area-title">{m.home_service_area_title()}</h2>
      </div>
      <div className="guidance-grid">
        <div>
          <p>{m.home_service_area_p1()}</p>
        </div>
        <div>
          <p>{m.home_service_area_p2()}</p>
          <Link className="text-link" to="/contact">
            {m.home_service_area_cta()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="site-width home-lead">
      <div className="hero-copy">
        <p className="hero-location">
          <MapPin size={18} aria-hidden="true" /> {m.home_hero_location({city: brand.city, country: brand.country})}
        </p>
        <h1>{m.home_hero_heading()}</h1>
        <p className="hero-message">{m.home_hero_message()}</p>
        <div className="action-row hero-actions">
          <PrimaryInquiry message={m.contact_quote_message()} />
          <Link className="text-link" to="/services">
            {m.home_hero_services()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <RepairNavigation />
      <figure className="hero-figure">
        <ContentImage
          src="/services-media/renovation-hero.webp"
          avifSrcSet={heroAvifSrcSet}
          webpSrcSet={heroWebpSrcSet}
          srcSet={heroWebpSrcSet}
          sizes={heroSizes}
          alt={m.home_hero_image_alt()}
          width="1080"
          height="810"
          fetchPriority="high"
          loading="eager"
        />
        <figcaption>
          <span>{m.home_illustration()}</span>
          <a className="text-link" href={contact.instagram}>
            {m.home_hero_instagram()} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </figcaption>
      </figure>
      <Advantages />
    </section>
  );
}

function EstimateGuide() {
  return (
    <section className="tinted-section" aria-labelledby="home-estimate">
      <div className="site-width section-block">
        <div className="section-heading">
          <h2 id="home-estimate">{m.home_estimate_title()}</h2>
          <Link to="/contact" className="text-link">
            {m.home_estimate_cta()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ol className="home-estimate-steps">
          <li>
            <h3>{m.home_estimate_step1_title()}</h3>
            <p>{m.home_estimate_step1_text()}</p>
          </li>
          <li>
            <h3>{m.home_estimate_step2_title()}</h3>
            <p>{m.home_estimate_step2_text()}</p>
          </li>
          <li>
            <h3>{m.home_estimate_step3_title()}</h3>
            <p>{m.home_estimate_step3_text()}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ReviewHighlights() {
  return (
    <section className="site-width section-block home-reviews" aria-labelledby="home-reviews">
      <div className="section-heading">
        <h2 id="home-reviews">{m.home_reviews_title()}</h2>
        <Link className="text-link" to="/reviews">
          {m.home_reviews_all()} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <ul className="home-review-grid">
        {getFeaturedReviews().map(({id, subject, text}) => (
          <li key={id}>
            <article className="review-entry">
              <div className="review-copy">
                <Quote size={23} aria-hidden="true" />
                {subject && <h3>{subject}</h3>}
                <blockquote>
                  <p>{text}</p>
                </blockquote>
              </div>
              <Link
                className="text-link home-review-link"
                to="/reviews"
                hash={reviewAnchor(id)}
                aria-label={subject ? m.home_review_open_with_subject({subject}) : m.home_review_open()}
              >
                {m.home_review_open()} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Advantages() {
  return (
    <div className="advantages">
      <ul aria-label={m.home_company_title()}>
        {[m.company_term_materials_title(), m.company_term_visit_title(), m.company_term_warranty_title()].map((term) => (
          <li key={term}>
            <Check size={18} aria-hidden="true" />
            {term}
          </li>
        ))}
      </ul>
      <Link className="text-link" to="/about">
        {m.home_company_more()} <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  );
}
