import {Wrench, Hammer, CheckSquare, ArrowRight} from "lucide-react";

const featuredServices = [
  {
    image: "https://images.unsplash.com/photo-1574359411659-15573a21bc2c?q=80&w=2670&auto=format&fit=crop",
    alt: "Интерьер жилого помещения после ремонта",
    title: "Ремонт под ключ",
    description: "Полный цикл работ: от демонтажа до финальной уборки. Дизайн-проект в подарок.",
    className: "md:col-span-2",
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop",
    alt: "Современный интерьер с большими окнами",
    title: "Остекление и Балконы",
    description: "Безрамное остекление, системы Albert Genau, утепление и отделка лоджий.",
    className: "md:col-span-2",
  },
];

export const ServicesSection = () => (
  <section className="py-20 lg:py-32" id="services">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-2">Наши услуги</h2>
        <p className="text-3xl sm:text-4xl font-extrabold text-surface-dark dark:text-white">Комплексный подход к вашему комфорту</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        <FeaturedServiceCard {...featuredServices[0]} />
        <HandymanCard />
        <FurnitureCard />
        <FeaturedServiceCard {...featuredServices[1]} />
      </div>
    </div>
  </section>
);

function FeaturedServiceCard({image, alt, title, description, className}: (typeof featuredServices)[number]) {
  return (
    <article
      className={`group relative ${className} rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border dark:border-border-dark bg-surface-light dark:bg-surface-dark`}
    >
      <div className="absolute inset-0 bg-surface-dark/40 group-hover:bg-surface-dark/30 transition-colors z-10" />
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-linear-to-t from-surface-dark/90 to-transparent">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary rounded-lg text-white">
            <CheckSquare className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-border text-sm max-w-md">{description}</p>
      </div>
    </article>
  );
}

function HandymanCard() {
  return (
    <article className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border dark:border-border-dark bg-surface-light dark:bg-surface-dark flex flex-col p-6">
      <div className="flex-1 flex items-center justify-center mb-4">
        <div className="w-16 h-16 rounded-full bg-muted dark:bg-accent/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
          <Wrench className="w-8 h-8" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-surface-dark dark:text-white mb-2 text-center">Мастер на час</h3>
      <p className="text-center text-muted-foreground dark:text-muted text-sm">Срочный выезд электрика, сантехника или сборщика мебели.</p>
      <a
        href="#contact"
        className="mt-4 text-center text-primary font-medium text-sm group-hover:underline inline-flex items-center justify-center"
      >
        Заказать выезд <ArrowRight className="w-4 h-4 ml-1" />
      </a>
    </article>
  );
}

function FurnitureCard() {
  return (
    <article className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border dark:border-border-dark bg-surface-light dark:bg-surface-dark flex flex-col p-6">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-3xl -mr-4 -mt-4 transition-transform group-hover:scale-110" />
      <div className="mb-4 text-primary">
        <Hammer className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-surface-dark dark:text-white mb-2">Мебель на заказ</h3>
      <p className="text-muted-foreground dark:text-muted text-sm">Изготовление кухонь, шкафов и гардеробных по индивидуальным размерам.</p>
      <div className="mt-auto pt-4 flex items-center text-sm text-muted-foreground">
        <div className="h-4 w-4 bg-border rounded-full mr-2" /> 14 дней
      </div>
    </article>
  );
}
