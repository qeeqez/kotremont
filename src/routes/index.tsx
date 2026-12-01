import {ArrowRight, ArrowUpRight, MapPin} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {Advantages} from "@/components/CompanyDetails";
import {ContentImage} from "@/components/ContentImage";
import {ContactBanner, WhatsAppLink} from "@/components/ContactActions";
import {ServiceDirectory} from "@/components/ServiceDirectory";
import {brand, contact, repairScopeAnchors} from "@/config/content";
import {featuredReviews, reviewAnchor} from "@/config/reviews";
import {homeSeo} from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeSeo,
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <section className="site-width section-block catalog-layout" aria-labelledby="home-services">
        <div className="catalog-heading">
          <h2 id="home-services">Ремонт в Анталии</h2>
          <p className="home-services-intro">
            Выполняем отделку, ремонтируем электрику и сантехнику, делаем кухни и двери по размерам. Если задач несколько, их можно обсудить
            в одном обращении.
          </p>
        </div>
        <ServiceDirectory />
      </section>
      <ServiceArea />
      <EstimateGuide />
      <ReviewHighlights />
      <CompanyPreview />
      <ContactBanner />
    </>
  );
}

function ServiceArea() {
  return (
    <section className="site-width section-block catalog-layout" id="service-area" aria-labelledby="service-area-title">
      <div className="catalog-heading">
        <h2 id="service-area-title">Районы Анталии и выезд на объект</h2>
      </div>
      <div className="guidance-grid">
        <div>
          <p>
            Если ремонт нужен в Коньялты (Konyaaltı), в том числе в Хурме (Hurma), или в Ларе (Lara), укажите район и тип объекта. Например,
            это может быть косметический ремонт квартиры, отделка кухни или замена сантехники.
          </p>
        </div>
        <div>
          <p>
            Для объекта в Кепезе (Kepez) или Дошмеалты (Döşemealtı) также можно обсудить работы снаружи: покраску фасада, ремонт кровли или
            укладку плитки во дворе. Напишите район и задачу, чтобы уточнить возможность выезда.
          </p>
          <Link className="text-link" to="/contact">
            Уточнить выезд и обсудить смету <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="site-width home-lead">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-location">
            <MapPin size={18} aria-hidden="true" /> {brand.city}, {brand.country}
          </p>
          <h1>
            Ремонт <span>без хлопот</span>
          </h1>
          <p className="hero-message">Ремонтируем квартиры, виллы, офисы, кафе и рестораны. Помогаем с отдельными задачами по дому.</p>
          <div className="hero-actions">
            <WhatsAppLink />
            <Link className="text-link" to="/services">
              Все услуги <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="hero-figure">
          <ContentImage
            src="/services-media/renovation-hero.webp"
            avifSrcSet="/services-media/renovation-hero-small.avif 640w, /services-media/renovation-hero.avif 1080w"
            srcSet="/services-media/renovation-hero-small.webp 640w, /services-media/renovation-hero.webp 1080w"
            sizes="(max-width: 820px) 90vw, (max-width: 1380px) 42vw, 560px"
            alt="Светлая гостиная после ремонта с выходом на балкон, ровными стенами и светлым полом"
            width="1080"
            height="810"
            fetchPriority="high"
          />
          <a className="text-link" href={contact.instagram}>
            Фото и видео работ в Instagram <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <RepairNavigation />
    </section>
  );
}

function RepairNavigation() {
  return (
    <nav className="repair-nav" aria-label="Виды ремонта">
      <ul className="repair-types">
        <li>
          <Link to="/services" hash={repairScopeAnchors.cosmetic}>
            Косметический ремонт <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </li>
        <li>
          <Link to="/services" hash={repairScopeAnchors.capital}>
            Капитальный ремонт <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </li>
        <li>
          <Link to="/services/$category" params={{category: "handyman"}}>
            Помощь по дому <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

function EstimateGuide() {
  return (
    <section className="tinted-section" aria-labelledby="home-estimate">
      <div className="site-width section-block">
        <div className="catalog-heading home-estimate-heading">
          <h2 id="home-estimate">Что нужно для сметы</h2>
          <Link to="/contact" className="text-link">
            Обсудить смету <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ol className="home-estimate-steps">
          <li>
            <h3>Опишите задачу</h3>
            <p>Расскажите, что хотите обновить, починить или установить. Если работ несколько, перечислите их в одном сообщении.</p>
          </li>
          <li>
            <h3>Укажите район и покажите объект</h3>
            <p>Назовите район Анталии и тип объекта. Фото, план и примерные размеры пригодятся, если они есть.</p>
          </li>
          <li>
            <h3>Уточните сроки и материалы</h3>
            <p>Сообщите, когда хотите начать и какие материалы уже куплены. Это поможет обсудить выезд и объём работ.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ReviewHighlights() {
  return (
    <section className="site-width section-block" aria-labelledby="home-reviews">
      <div className="home-reviews-heading">
        <h2 className="content-heading" id="home-reviews">
          Отзывы клиентов
        </h2>
        <Link className="text-link" to="/reviews">
          Все отзывы <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <ul className="home-review-grid">
        {featuredReviews.map(({id, subject, text}) => (
          <li key={id}>
            <article className="review-entry">
              <div className="review-copy">
                {subject && <h3>{subject}</h3>}
                <blockquote>
                  <p>{text}</p>
                </blockquote>
              </div>
              <Link
                className="text-link home-review-link"
                to="/reviews"
                hash={reviewAnchor(id)}
                aria-label={subject ? "Открыть отзыв «" + subject + "»" : "Открыть отзыв"}
              >
                Открыть отзыв <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CompanyPreview() {
  return (
    <section className="tinted-section" aria-labelledby="home-company">
      <div className="site-width section-block catalog-layout">
        <div className="catalog-heading">
          <h2 id="home-company">Условия работы</h2>
          <Link className="text-link" to="/about">
            Подробнее о компании <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <Advantages />
      </div>
    </section>
  );
}
