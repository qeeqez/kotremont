import {ArrowRight} from "lucide-react";
import {Link, createFileRoute} from "@tanstack/react-router";
import {PageIntro} from "@/components/PageIntro";
import {ServiceDirectory} from "@/components/ServiceDirectory";
import {repairScopeAnchors} from "@/config/content";
import {createSeoMetadata} from "@/lib/seo";

const description =
  "Услуги «Кот Ремонт» в Анталии (Турция). Внутренняя отделка, наружные работы, изготовление по размерам, помощь по дому и устранение запахов.";

export const Route = createFileRoute("/services")({
  head: () => createSeoMetadata({title: "Услуги по ремонту и отделке в Анталии — Кот Ремонт", description, path: "/services"}),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro
        title="Услуги по ремонту в Анталии"
        description="Работаем в Анталии (Турция) с квартирами, виллами, офисами, кафе и ресторанами. В каждом разделе есть перечень работ и подсказки, что прислать для сметы."
      />
      <section className="site-width section-block catalog-layout" aria-labelledby="service-categories">
        <div className="catalog-heading">
          <h2 id="service-categories">Виды работ</h2>
        </div>
        <ServiceDirectory />
      </section>
      <RepairScopeGuide />
    </>
  );
}

function RepairScopeGuide() {
  return (
    <section className="tinted-section" aria-labelledby="repair-scope-title">
      <div className="site-width section-block catalog-layout">
        <div className="catalog-heading">
          <h2 id="repair-scope-title">Как выбрать объём ремонта</h2>
        </div>
        <dl className="company-terms">
          <div id={repairScopeAnchors.cosmetic}>
            <dt>Косметический ремонт</dt>
            <dd>
              Подходит, когда нужно обновить внешний вид комнаты и сохранить существующую планировку. Можно подготовить и покрасить стены,
              переклеить обои, заменить ламинат и плинтусы. Укажите, что хотите обновить и в каком состоянии отделка.
              <div>
                <Link className="text-link" to="/services/$category" params={{category: "interior"}}>
                  Внутренние работы <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </dd>
          </div>
          <div id={repairScopeAnchors.capital}>
            <dt>Капитальный ремонт</dt>
            <dd>
              Если вместе с отделкой нужно обновить электрику, водопровод или вентиляцию, перечислите задачи по помещениям. Например, для
              ванной могут понадобиться сантехника, плитка и установка душевой кабины.
              <div>
                <Link className="text-link" to="/contact">
                  Обсудить список работ <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </dd>
          </div>
          <div>
            <dt>Отдельная работа по дому</dt>
            <dd>
              Закажите только то, что сейчас необходимо. Например, замену смесителя, навеску полок, сборку мебели или восстановление
              ламината на отдельном участке.
              <div>
                <Link className="text-link" to="/services/$category" params={{category: "handyman"}}>
                  Помощь по дому <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
