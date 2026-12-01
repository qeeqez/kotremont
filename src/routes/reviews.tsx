import {createFileRoute} from "@tanstack/react-router";
import {ContactBanner} from "@/components/ContactActions";
import {PageIntro} from "@/components/PageIntro";
import {ReviewGallery} from "@/components/ReviewGallery";
import {reviews} from "@/config/reviews";
import {createSeoMetadata} from "@/lib/seo";

const description = "Отзывы клиентов «Кот Ремонт» о ремонте и помощи по дому в Анталии. Цитаты и оригинальные скриншоты переписки.";

export const Route = createFileRoute("/reviews")({
  head: () => createSeoMetadata({title: "Отзывы клиентов о ремонте в Анталии — Кот Ремонт", description, path: "/reviews"}),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <PageIntro title="Отзывы клиентов" description="Короткие цитаты из отзывов. Скриншоты переписки можно открыть прямо на странице." />
      <ReviewGallery entries={reviews} />
      <ContactBanner />
    </>
  );
}
