

export const ContactCTASection = () => {
  return (
    <section className="py-32 bg-background-light dark:bg-background-dark" id="contact">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Готовы начать ремонт?</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            Оставьте заявку на бесплатный замер. Наш инженер приедет в удобное время, оценит объем работ и составит предварительную смету.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                             <button className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-0.5 border-t border-white/20">
                                 Вызвать замерщика
                             </button>
                             <button className="px-8 py-3 bg-transparent border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                                 Скачать прайс-лист
                             </button>
                        </div>
                    </div>
                    {/* Mascot Image */}
                    <div className="hidden md:block w-1/3">
                        <img 
                            src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=1760&auto=format&fit=crop" 
                            alt="Site Engineer" 
                            className="w-full h-auto object-cover rounded-full aspect-square opacity-90 drop-shadow-xl border-4 border-white dark:border-gray-700" 
                        />
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};
