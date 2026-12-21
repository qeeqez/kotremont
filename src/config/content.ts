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
  address: "Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye",
  postalAddress: {
    streetAddress: "Liman, 8. Sk. 2A",
    addressLocality: "Konyaaltı",
    addressRegion: "Antalya",
    postalCode: "07130",
    addressCountry: "TR",
  },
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

export function getHomeFaqItems() {
  return [
    {question: m.home_faq_q1(), answer: m.home_faq_a1()},
    {question: m.home_faq_q2(), answer: m.home_faq_a2()},
    {question: m.home_faq_q3(), answer: m.home_faq_a3()},
    {question: m.home_faq_q4(), answer: m.home_faq_a4()},
    {question: m.home_faq_q5(), answer: m.home_faq_a5()},
    {question: m.home_faq_q6(), answer: m.home_faq_a6()},
    {question: m.home_faq_q7(), answer: m.home_faq_a7()},
  ];
}
