export type ReviewImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Review = {
  id: string;
  subject?: string;
  author?: string;
} & ({text: string; image?: ReviewImage} | {text?: never; image: ReviewImage});

export const reviews: readonly Review[] = [
  {
    id: "01",
    subject: "Устранение плесени",
    text: "В этот же вечер плесень была удалена без следов и порчи поверхности (перекрашивать ничего не пришлось, что огромный плюс)",
  },
  {
    id: "02",
    subject: "Чистка бойлера",
    text: "Первый раз почистили бойлер за полтора года проживания",
  },
  {
    id: "03",
    subject: "Плесень и запахи",
    text: "Крайне рекомендую! Ушла и плесень и запахи! Отлично",
  },
  {
    id: "04",
    subject: "Помощь по квартире",
    text: "По всем вопросам по квартире обращаемся к нему\nМастер на все руки\nРекомендуем!",
  },
  {
    id: "05",
    subject: "Ремонт мебели",
    text: "Сходил со мной купить недостающие элементы, починил кровать и шкаф и многое другое!",
  },
  {
    id: "06",
    subject: "О работе мастера",
    text: "Большое спасибо за помощь 🙏\nВыходной день, быстрый ответ, отличная работа!\nСпасибо!",
  },
].map(({id, subject, text}) => ({
  id,
  subject,
  text,
  image: {
    src: "/reviews/" + id + ".avif",
    alt: "Скриншот переписки с отзывом о ремонтных работах",
    width: 1200,
    height: 1600,
  },
}));

export const featuredReviews = reviews.filter(({id, text}) => (id === "03" || id === "05") && text);

export function reviewAnchor(id: Review["id"]) {
  return "review-" + id;
}
