import {companyTerms} from "@/config/content";

const properties = ["Квартиры и виллы", "Офисы", "Кафе и рестораны"];

export function PropertyStrip() {
  return (
    <section className="property-band" aria-label="Объекты ремонта">
      <div className="site-width property-grid">
        <p>Что ремонтируем</p>
        <ul>
          {properties.map((property) => (
            <li key={property}>{property}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Advantages() {
  return (
    <ul className="check-list">
      {companyTerms.map(({title}) => (
        <li key={title}>{title}</li>
      ))}
    </ul>
  );
}
