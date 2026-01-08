
import { Star } from "lucide-react";

export const ReviewsSection = () => {
    const reviews = [
        {
            name: "Елена Смирнова",
            initial: "Е",
            color: "from-purple-400 to-indigo-500",
            text: "Очень переживали, как делать ремонт, находясь в другой стране. Ребята из Kot Remont скидывали фотоотчеты каждый день. Сделали все в срок и в бюджет. Рекомендую!",
            chat_user: "Здравствуйте! Мы уже заселились. Все просто супер! 😍",
            chat_reply: "Рады, что вам понравилось! Спасибо за доверие 🙏"
        },
        {
            name: "Алексей П.",
            initial: "А",
            color: "from-blue-400 to-cyan-500",
            text: "Единственная компания в Анталии, которая реально дает гарантию и заключает нормальный договор. Цены не самые низкие, но зато нервы в порядке. Советую!",
            chat_user: null,
            chat_reply: null
        },
        {
            name: "Denis K.",
            initial: "D",
            color: "from-orange-400 to-red-500",
            text: "Заказывали остекление балкона и встроенные шкафы. Качество материалов отличное, монтажники вежливые и аккуратные. Убрали за собой весь мусор.",
            chat_user: "Кухня получилась именно такой, как в проекте 👍",
            chat_reply: null
        }
    ];

  return (
    <section className="py-32 bg-gray-50 dark:bg-gray-900/50 relative" id="reviews">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
                 <h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-2">Отзывы</h2>
                 <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                    Что говорят наши клиенты
                 </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reviews.map((review, i) => (
                    <div key={i} className="backdrop-blur-md bg-white/70 dark:bg-gray-800/70 border border-white/50 dark:border-gray-700 p-8 rounded-3xl shadow-glass flex flex-col h-full hover:transform hover:-translate-y-1 transition-all duration-300">
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                                {review.initial}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white">{review.name}</h4>
                                <div className="flex text-yellow-400 text-sm">
                                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                                </div>
                            </div>
                        </div>

                        {/* Chat Bubbles */}
                        {review.chat_user && (
                            <div className="bg-gray-100 dark:bg-gray-700/50 rounded-xl p-3 mb-5 text-xs font-medium space-y-2 border border-gray-200 dark:border-gray-600/50">
                                <div className="flex justify-end">
                                    <div className="bg-green-100 text-green-800 p-2 rounded-2xl rounded-tr-sm max-w-[85%] shadow-sm">
                                        {review.chat_user}
                                    </div>
                                </div>
                                {review.chat_reply && (
                                    <div className="flex justify-start">
                                        <div className="bg-white dark:bg-gray-600 text-gray-800 dark:text-gray-100 p-2 rounded-2xl rounded-tl-sm max-w-[85%] shadow-sm">
                                            {review.chat_reply}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed flex-grow">
                            "{review.text}"
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};
