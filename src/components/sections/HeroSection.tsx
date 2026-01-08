
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { content } from "@/config/content";

export const HeroSection = () => {
  return (
    <section className="relative pt-16 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <div className="relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Работаем в Анталии
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15] mb-6">
              Ремонт без хлопот <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-300">
                в Вашей квартире
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
              Русскоговорящая команда профессионалов. Выполняем ремонт любой сложности с гарантией 24 месяца и соблюдением сроков.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={content.brand.contact.whatsapp} target="_blank" rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-white bg-primary transition-all shadow-glow hover:shadow-primary/50 hover:-translate-y-1 overflow-hidden border-t border-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)]"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                     Написать в WhatsApp <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </a>
              
              <a 
                href="#portfolio"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-2xl text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm hover:shadow-lg hover:-translate-y-1"
              >
                Смотреть работы
              </a>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-wrap gap-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Официальный договор</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span>Оптовые цены на материалы</span>
                </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative order-1 lg:order-2 h-[400px] lg:h-[600px] w-full">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/30 to-purple-500/20 rounded-full blur-[80px] animate-pulse -z-10" />
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2.5rem] transform rotate-3 scale-95 opacity-50 dark:opacity-20" />
             
             <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 dark:border-gray-700 group">
                <img 
                    src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop" 
                    alt="Modern Interior Renovation" 
                    className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105" 
                />
                
                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 dark:border-gray-700 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Текущий проект</p>
                        <p className="font-bold text-gray-900 dark:text-white">ЖК "Sun & Sea", Коньяалты</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full">
                        Сдача через 5 дней
                    </div>
                </div>
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};
