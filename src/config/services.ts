import {m} from "../paraglide/messages.js";
import {getServicePageContent} from "./service-page-content";
import {getServiceWorkGroups} from "./service-work-groups";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  searchTitle: string;
  related: readonly {slug: string; label: string}[];
  intro: string;
  illustration: {src: string; thumbnail: string; alt: string};
  examples: readonly {title: string; description: string}[];
  groups: readonly {title: string; explanation: string; items: readonly string[]; image: {src: string; alt: string}}[];
  quote: readonly string[];
  questions: readonly {question: string; answer: string}[];
};

function interiorService(page: ReturnType<typeof getServicePageContent>, groups: ReturnType<typeof getServiceWorkGroups>) {
  return {
    slug: "interior",
    title: m.service_interior_title(),
    shortTitle: m.service_interior_short(),
    description: m.service_interior_description(),
    intro: m.service_interior_intro(),
    ...page.interior,
    groups: groups.interior,
    quote: [m.service_interior_quote1(), m.service_interior_quote2(), m.service_interior_quote3()],
    questions: [
      {question: m.service_interior_q1(), answer: m.service_interior_a1()},
      {question: m.service_interior_q2(), answer: m.service_interior_a2()},
      {question: m.service_interior_q3(), answer: m.service_interior_a3()},
      {question: m.service_interior_q4(), answer: m.service_interior_a4()},
      {question: m.service_interior_q5(), answer: m.service_interior_a5()},
      {question: m.service_interior_q6(), answer: m.service_interior_a6()},
    ],
  };
}

function exteriorService(page: ReturnType<typeof getServicePageContent>, groups: ReturnType<typeof getServiceWorkGroups>) {
  return {
    slug: "exterior",
    title: m.service_exterior_title(),
    shortTitle: m.service_exterior_short(),
    description: m.service_exterior_description(),
    intro: m.service_exterior_intro(),
    ...page.exterior,
    groups: groups.exterior,
    quote: [m.service_exterior_quote1(), m.service_exterior_quote2(), m.service_exterior_quote3()],
    questions: [
      {question: m.service_exterior_q1(), answer: m.service_exterior_a1()},
      {question: m.service_exterior_q2(), answer: m.service_exterior_a2()},
      {question: m.service_exterior_q3(), answer: m.service_exterior_a3()},
      {question: m.service_exterior_q4(), answer: m.service_exterior_a4()},
      {question: m.service_exterior_q5(), answer: m.service_exterior_a5()},
      {question: m.service_exterior_q6(), answer: m.service_exterior_a6()},
    ],
  };
}

function fabricationService(page: ReturnType<typeof getServicePageContent>, groups: ReturnType<typeof getServiceWorkGroups>) {
  return {
    slug: "fabrication",
    title: m.service_fabrication_title(),
    shortTitle: m.service_fabrication_short(),
    description: m.service_fabrication_description(),
    intro: m.service_fabrication_intro(),
    ...page.fabrication,
    groups: groups.fabrication,
    quote: [m.service_fabrication_quote1(), m.service_fabrication_quote2(), m.service_fabrication_quote3()],
    questions: [
      {question: m.service_fabrication_q1(), answer: m.service_fabrication_a1()},
      {question: m.service_fabrication_q2(), answer: m.service_fabrication_a2()},
      {question: m.service_fabrication_q3(), answer: m.service_fabrication_a3()},
      {question: m.service_fabrication_q4(), answer: m.service_fabrication_a4()},
      {question: m.service_fabrication_q5(), answer: m.service_fabrication_a5()},
      {question: m.service_fabrication_q6(), answer: m.service_fabrication_a6()},
    ],
  };
}

function handymanService(page: ReturnType<typeof getServicePageContent>, groups: ReturnType<typeof getServiceWorkGroups>) {
  return {
    slug: "handyman",
    title: m.service_handyman_title(),
    shortTitle: m.service_handyman_short(),
    description: m.service_handyman_description(),
    intro: m.service_handyman_intro(),
    ...page.handyman,
    groups: groups.handyman,
    quote: [m.service_handyman_quote1(), m.service_handyman_quote2(), m.service_handyman_quote3()],
    questions: [
      {question: m.service_handyman_q1(), answer: m.service_handyman_a1()},
      {question: m.service_handyman_q2(), answer: m.service_handyman_a2()},
      {question: m.service_handyman_q3(), answer: m.service_handyman_a3()},
      {question: m.service_handyman_q4(), answer: m.service_handyman_a4()},
      {question: m.service_handyman_q5(), answer: m.service_handyman_a5()},
      {question: m.service_handyman_q6(), answer: m.service_handyman_a6()},
    ],
  };
}

function odorRemovalService(page: ReturnType<typeof getServicePageContent>, groups: ReturnType<typeof getServiceWorkGroups>) {
  return {
    slug: "odor-removal",
    title: m.service_odor_title(),
    shortTitle: m.service_odor_short(),
    description: m.service_odor_description(),
    intro: m.service_odor_intro(),
    ...page["odor-removal"],
    groups: groups["odor-removal"],
    quote: [m.service_odor_quote1(), m.service_odor_quote2(), m.service_odor_quote3()],
    questions: [
      {question: m.service_odor_q1(), answer: m.service_odor_a1()},
      {question: m.service_odor_q2(), answer: m.service_odor_a2()},
      {question: m.service_odor_q3(), answer: m.service_odor_a3()},
      {question: m.service_odor_q4(), answer: m.service_odor_a4()},
      {question: m.service_odor_q5(), answer: m.service_odor_a5()},
      {question: m.service_odor_q6(), answer: m.service_odor_a6()},
    ],
  };
}

export function getServices(): readonly Service[] {
  const page = getServicePageContent();
  const groups = getServiceWorkGroups();
  return [
    interiorService(page, groups),
    exteriorService(page, groups),
    fabricationService(page, groups),
    handymanService(page, groups),
    odorRemovalService(page, groups),
  ];
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getServices().find((service) => service.slug === slug);
}
