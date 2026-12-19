import {ArrowRight, ChevronDown} from "lucide-react";
import {Link} from "@tanstack/react-router";
import {getHomeFaqItems} from "@/config/content";
import type {ServiceSlug} from "@/config/identifiers";
import {m} from "@/paraglide/messages.js";

type ScenarioItem = {
  title: string;
  text: string;
  cta: string;
  category: ServiceSlug;
};

function getAntalyaScenarios(): readonly ScenarioItem[] {
  return [
    {title: m.home_scenario1_title(), text: m.home_scenario1_text(), cta: m.home_scenario1_cta(), category: "interior"},
    {title: m.home_scenario2_title(), text: m.home_scenario2_text(), cta: m.home_scenario2_cta(), category: "exterior"},
    {title: m.home_scenario3_title(), text: m.home_scenario3_text(), cta: m.home_scenario3_cta(), category: "fabrication"},
  ];
}

export function AntalyaScenarios() {
  const scenarios = getAntalyaScenarios();
  return (
    <section className="site-width section-block" aria-labelledby="home-scenarios-title">
      <div className="section-heading">
        <h2 id="home-scenarios-title">{m.home_scenarios_title()}</h2>
      </div>
      <ul className="home-scenarios">
        {scenarios.map(({title, text, cta, category}) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            <Link className="text-link home-scenario-link" to="/services/$category" params={{category}}>
              {cta} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomeFaq() {
  const items = getHomeFaqItems();
  return (
    <section className="site-width section-block service-questions home-faq" aria-labelledby="home-faq-title">
      <div className="section-heading">
        <h2 id="home-faq-title">{m.home_faq_title()}</h2>
      </div>
      {items.map(({question, answer}) => (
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
