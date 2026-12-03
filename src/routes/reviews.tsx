import {createFileRoute} from "@tanstack/react-router";
import {ContactBanner} from "@/components/ContactActions";
import {PageIntro} from "@/components/PageIntro";
import {ReviewGallery} from "@/components/ReviewGallery";
import {getReviews} from "@/config/reviews";
import {createSeoMetadata, getBreadcrumbItems, getBreadcrumbStructuredData, serializeJsonLd} from "@/lib/seo";
import {getReviewsStructuredData} from "@/lib/seo-structured";
import {m} from "@/paraglide/messages.js";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    ...createSeoMetadata({title: m.seo_reviews_title(), description: m.seo_reviews_description(), path: "/reviews"}),
    scripts: [
      {type: "application/ld+json", children: serializeJsonLd(getReviewsStructuredData(getReviews()))},
      {
        type: "application/ld+json",
        children: serializeJsonLd(getBreadcrumbStructuredData(getBreadcrumbItems({name: m.reviews_intro_title(), path: "/reviews"}))),
      },
    ],
  }),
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
