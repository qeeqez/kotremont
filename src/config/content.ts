import {m} from "../paraglide/messages.js";

export {repairScopeAnchors} from "./identifiers";

export const brand = {
  get name() {
    return m.brand_name();
  },
  get city() {
    return m.brand_city();
  },
  get country() {
    return m.brand_country();
  },
  get slogan() {
    return m.brand_slogan();
  },
};

export const contact = {
  phone: "+90 (531) 4577870",
  telephone: "tel:+905314577870",
  whatsapp: "https://wa.me/905314577870",
  telegram: "https://t.me/vladimirsosnovsky",
  instagram: "https://www.instagram.com/kotremontantalya/",
  googleMaps: "https://maps.app.goo.gl/TUCrzG6tNkgDpFiXA",
  googleMapsCid: "https://www.google.com/maps?cid=13455211009433378057",
};

export function getCompanyTerms() {
  return [
    {title: m.company_term_russian_title(), description: m.company_term_russian_text()},
    {title: m.company_term_visit_title(), description: m.company_term_visit_text()},
    {title: m.company_term_materials_title(), description: m.company_term_materials_text()},
    {title: m.company_term_payment_title(), description: m.company_term_payment_text()},
    {title: m.company_term_warranty_title(), description: m.company_term_warranty_text()},
  ];
}
