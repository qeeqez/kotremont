import {Users, ShieldCheck, Banknote} from "lucide-react";

export const FeaturesSection = () => {
  const features = [
    {
      icon: Users,
      title: "Русские мастера",
      desc: "Квалифицированная бригада без языкового барьера. Понимаем ваши требования с полуслова.",
    },
    {
      icon: ShieldCheck,
      title: "Гарантия 24 месяца",
      desc: "Официальная гарантия на все виды работ. Исправляем любые недочеты за свой счет.",
    },
    {
      icon: Banknote,
      title: "Честные цены",
      desc: "Фиксированная смета до начала работ. Оптовые цены на строительные материалы.",
    },
  ];

  return (
    <section className="py-12 bg-white dark:bg-surface-dark border-y border-border-light dark:border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 rounded-xl hover:bg-background dark:hover:bg-surface-dark transition-colors cursor-default"
            >
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-surface-dark dark:text-white mb-1">{f.title}</h3>
                <p className="text-sm text-border-dark dark:text-muted">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
