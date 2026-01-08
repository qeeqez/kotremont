
import { Wrench, Hammer, CheckSquare, ArrowRight } from "lucide-react";

export const ServicesSection = () => {
  return (
    <section className="py-20 lg:py-32" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-2">Наши услуги</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
             Комплексный подход к вашему комфорту
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
           {/* Card 1: Turnkey - Large */}
           <div className="group relative md:col-span-2 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/30 transition-colors z-10" />
              <img 
                src="https://images.unsplash.com/photo-1574359411659-15573a21bc2c?q=80&w=2670&auto=format&fit=crop" 
                alt="Interior Works" 
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-gray-900/90 to-transparent">
                  <div className="flex items-center gap-3 mb-2">
                       <div className="p-2 bg-primary rounded-lg text-white">
                           <CheckSquare className="w-6 h-6" />
                       </div>
                       <h3 className="text-2xl font-bold text-white">Ремонт под ключ</h3>
                  </div>
                  <p className="text-gray-200 text-sm max-w-md">
                      Полный цикл работ: от демонтажа до финальной уборки. Дизайн-проект в подарок.
                  </p>
              </div>
           </div>

           {/* Card 2: Handyman */}
           <div className="group relative md:col-span-1 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark flex flex-col p-6">
                <div className="flex-1 flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-900/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Wrench className="w-8 h-8" />
                    </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">Мастер на час</h3>
                <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                    Срочный выезд электрика, сантехника или сборщика мебели.
                </p>
                <a href="#" className="mt-4 text-center text-primary font-medium text-sm group-hover:underline inline-flex items-center justify-center">
                    Заказать выезд <ArrowRight className="w-4 h-4 ml-1" />
                </a>
           </div>

           {/* Card 3: Furniture */}
           <div className="group relative md:col-span-1 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark flex flex-col p-6">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                <div className="mb-4 text-primary">
                    <Hammer className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Мебель на заказ</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Изготовление кухонь, шкафов и гардеробных по индивидуальным размерам.
                </p>
                <div className="mt-auto pt-4 flex items-center text-sm text-gray-400">
                    <div className="h-4 w-4 bg-gray-200 rounded-full mr-2" /> 14 дней
                </div>
           </div>

           {/* Card 4: Glazing - Large */}
           <div className="group relative md:col-span-2 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="absolute inset-0 bg-gray-900/50 group-hover:bg-gray-900/40 transition-colors z-10" />
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop" 
                alt="Glazing Works" 
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-gray-900/90 to-transparent">
                  <div className="flex items-center gap-3 mb-2">
                       <div className="p-2 bg-primary rounded-lg text-white">
                           <CheckSquare className="w-6 h-6" />
                       </div>
                       <h3 className="text-2xl font-bold text-white">Остекление и Балконы</h3>
                  </div>
                  <p className="text-gray-200 text-sm max-w-md">
                      Безрамное остекление, системы Albert Genau, утепление и отделка лоджий.
                  </p>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
};
