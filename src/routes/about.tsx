import {ArrowRight, ArrowUpRight} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {PropertyStrip} from "@/components/CompanyDetails";
import {PageIntro} from "@/components/PageIntro";
import {companyTerms, contact} from "@/config/content";
import {createSeoMetadata} from "@/lib/seo";

const description =
  "Кот Ремонт выполняет косметический и капитальный ремонт и помогает с работами по дому в Анталии (Турция). Русскоговорящие мастера, выезд и смета.";

export const Route = createFileRoute("/about")({
  head: () => createSeoMetadata({title: "Кот Ремонт — русскоговорящие мастера в Анталии", description, path: "/about"}),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro
        title="О компании"
        description="«Кот Ремонт» работает в Анталии (Турция). К нам можно обратиться за косметическим или капитальным ремонтом, а также с отдельными задачами по дому."
      />
      <PropertyStrip />
      <div className="site-width section-block guidance-grid">
        <section aria-labelledby="about-scope">
          <h2 className="content-heading" id="about-scope">
            С чем можно обратиться
          </h2>
          <p>
            В квартире или вилле можно обсудить отделку комнаты, ремонт санузла, остекление балкона или кухню по размерам. Если ремонт
            затрагивает несколько помещений, отметьте, что нужно сделать в каждом и какие покрытия хотите сохранить.
          </p>
          <p>
            Для офисов, кафе и ресторанов можно обсудить отделку, освещение, водопровод и вентиляцию. Укажите, какие зоны затронет ремонт и
            продолжит ли часть помещения работать. Это поможет определить объём и порядок работ.
          </p>
          <Link className="text-link" to="/services">
            Посмотреть услуги <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
        <section aria-labelledby="about-visit">
          <h2 className="content-heading" id="about-visit">
            Как обсудить выезд и смету
          </h2>
          <ol className="consult-steps">
            <li>Укажите район Анталии, тип объекта и что требуется сделать.</li>
            <li>Приложите фото или план, если они есть. Отметьте, какие размеры известны и какие материалы уже куплены.</li>
            <li>Свяжитесь с нами, чтобы обсудить объём работ, выезд и что учесть в смете.</li>
          </ol>
          <Link className="text-link" to="/contact">
            Связаться с нами <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
      <CompanyTerms />
    </>
  );
}

function CompanyTerms() {
  return (
    <section className="tinted-section" aria-labelledby="company-terms">
      <div className="site-width section-block page-grid">
        <div>
          <h2 className="content-heading" id="company-terms">
            Условия работы
          </h2>
          <dl className="company-terms">
            {companyTerms.map(({title, description}) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="dark-panel proof-panel">
          <h2>Работы и отзывы</h2>
          <a className="text-link" href={contact.instagram}>
            Фото и видео в Instagram <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <Link className="text-link" to="/reviews">
            Отзывы клиентов <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </section>
  );
}
