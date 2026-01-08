import ReviewImage from "./ReviewImage.tsx";
import ReviewHeader from "./ReviewHeader.tsx";

export default function ReviewGallery() {
  return (
    <div className="w-full flex gap-6 snap-x snap-mandatory overflow-x-auto pb-10">
      <ReviewHeader />
      <ReviewImage src="/reviews/01.avif" />
      <ReviewImage src="/reviews/02.avif" />
      <ReviewImage src="/reviews/03.avif" />
      <ReviewImage src="/reviews/04.avif" />
      <ReviewImage src="/reviews/05.avif" />
      <ReviewImage src="/reviews/06.avif" />
    </div>
  );
}
