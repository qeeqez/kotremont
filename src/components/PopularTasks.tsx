import {ArrowRight} from "lucide-react";
import {Link} from "@tanstack/react-router";
import type {ServiceSlug} from "@/config/identifiers";
import {m} from "@/paraglide/messages.js";

type PopularTask = {
  label: string;
  category: ServiceSlug;
  hash: string;
};

function getPopularTasks(): readonly PopularTask[] {
  return [
    {label: m.popular_task_handyman(), category: "handyman", hash: "work-2"},
    {label: m.popular_task_plumbing(), category: "handyman", hash: "work-1"},
    {label: m.popular_task_electrical(), category: "interior", hash: "work-4"},
    {label: m.popular_task_mold(), category: "handyman", hash: "work-3"},
    {label: m.popular_task_bathroom(), category: "interior", hash: "work-3"},
    {label: m.popular_task_painting(), category: "interior", hash: "work-1"},
    {label: m.popular_task_kitchen(), category: "fabrication", hash: "work-1"},
    {label: m.popular_task_doors(), category: "fabrication", hash: "work-2"},
    {label: m.popular_task_balcony(), category: "fabrication", hash: "work-3"},
    {label: m.popular_task_roof(), category: "exterior", hash: "work-2"},
    {label: m.popular_task_yard(), category: "exterior", hash: "work-3"},
    {label: m.popular_task_odor(), category: "odor-removal", hash: "work-1"},
  ];
}

export function PopularTasks() {
  const tasks = getPopularTasks();
  return (
    <section className="site-width section-block popular-tasks-section" aria-labelledby="popular-tasks-title">
      <div className="catalog-heading">
        <h2 id="popular-tasks-title">{m.popular_tasks_title()}</h2>
        <p className="home-services-intro">{m.popular_tasks_intro()}</p>
      </div>
      <nav className="work-shortcuts popular-tasks" aria-label={m.popular_tasks_title()}>
        {tasks.map(({label, category, hash}) => (
          <Link key={label} to="/services/$category" params={{category}} hash={hash}>
            <span>{label}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </section>
  );
}
