import {createFileRoute} from "@tanstack/react-router";
import {ContactBanner} from "@/components/ContactActions";
import {PageIntro} from "@/components/PageIntro";
import {ReviewGallery} from "@/components/ReviewGallery";
import {getReviews} from "@/config/reviews";
import {createSeoMetadata} from "@/lib/seo";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/reviews")({
  head: () => createSeoMetadata({title: m.seo_reviews_title(), description: m.seo_reviews_description(), path: "/reviews"}),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <PageIntro title={m.reviews_intro_title()} description={m.reviews_intro_description()} />
      <ReviewGallery entries={getReviews()} />
      <ContactBanner />
    </>
  );
}
