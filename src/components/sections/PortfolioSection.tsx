
import { Play, ArrowRight, Video } from "lucide-react";

export const PortfolioSection = () => {
  return (
    <section className="py-32 bg-background-light dark:bg-background-dark relative overflow-hidden" id="portfolio">
        <div className="absolute left-0 top-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                     <h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-2">Портфолио</h2>
                     <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                        Наши последние проекты
                     </p>
                </div>
                <a href="#" className="inline-flex items-center text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors">
                     Смотреть весь Instagram <ArrowRight className="w-4 h-4 ml-2" />
                </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]">
                {/* Main Video Project */}
                <div className="sm:col-span-2 row-span-2 relative group rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300">
                    <img 
                        src="https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?q=80&w=2673&auto=format&fit=crop" 
                        alt="Villa Project" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 shadow-xl group-hover:scale-110 transition-transform duration-300">
                             <Play className="w-6 h-6 text-white fill-current ml-1" />
                         </div>
                    </div>
                    <div className="absolute bottom-6 left-6 text-white">
                         <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-medium border border-white/10 mb-2">
                             <Video className="w-3 h-3" /> Видео обзор
                         </div>
                         <h3 className="text-xl font-bold">Вилла в Калкане</h3>
                         <p className="text-gray-200 text-sm">Капитальный ремонт, 3 месяца</p>
                    </div>
                </div>

                {/* Small Project 1 */}
                <div className="col-span-1 row-span-1 relative group rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300">
                     <img 
                        src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2696&auto=format&fit=crop" 
                        alt="Kitchen" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                         <p className="font-bold text-sm">Кухня-гостиная</p>
                    </div>
                </div>

                {/* Small Project 2 */}
                <div className="col-span-1 row-span-1 relative group rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300">
                     <img 
                        src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2670&auto=format&fit=crop" 
                        alt="Balcony" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                         <p className="font-bold text-sm">Балкон Albert Genau</p>
                    </div>
                </div>
                
                {/* Before/After Project */}
                <div className="sm:col-span-2 row-span-1 relative group rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300">
                     <img 
                        src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=2676&auto=format&fit=crop" 
                        alt="Before After" 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-gray-900 dark:text-white shadow-sm">
                        До/После
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
};
