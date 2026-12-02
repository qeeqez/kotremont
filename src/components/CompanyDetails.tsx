import {getCompanyTerms} from "@/config/content";
import {m} from "@/paraglide/messages.js";

export function PropertyStrip() {
  const properties = [m.property_item_homes(), m.property_item_offices(), m.property_item_hospitality()];
  return (
    <section className="property-band" aria-label={m.property_band_label()}>
      <div className="site-width property-grid">
        <p>{m.property_band_title()}</p>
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
      {getCompanyTerms().map(({title}) => (
        <li key={title}>{title}</li>
      ))}
    </ul>
  );
}
