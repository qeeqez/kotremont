import {ChevronDown} from "lucide-react";
import {getHomeFaqItems} from "@/config/content";
import {m} from "@/paraglide/messages.js";

function getAntalyaScenarios() {
  return [
    {title: m.home_scenario1_title(), text: m.home_scenario1_text()},
    {title: m.home_scenario2_title(), text: m.home_scenario2_text()},
    {title: m.home_scenario3_title(), text: m.home_scenario3_text()},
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
        {scenarios.map(({title, text}) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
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
