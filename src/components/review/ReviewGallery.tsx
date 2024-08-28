import ReviewImage from "./ReviewImage.tsx";
import ReviewHeader from "./ReviewHeader.tsx";

export default function ReviewGallery() {
  return (
    <div className="w-full flex gap-6 snap-x snap-mandatory overflow-x-auto pb-10">
      <ReviewHeader/>
      <ReviewImage src="/reviews/01.jpg"/>
      <ReviewImage src="/reviews/02.jpg"/>
      <ReviewImage src="/reviews/03.jpg"/>
      <ReviewImage src="/reviews/04.jpg"/>
      <ReviewImage src="/reviews/05.jpg"/>
      <ReviewImage src="/reviews/06.jpg"/>
    </div>
  );
}