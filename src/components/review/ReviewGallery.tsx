import ReviewImage from "./ReviewImage.tsx";
import ReviewHeader from "./ReviewHeader.tsx";

export default function ReviewGallery() {
  const images = ["/reviews/01.avif", "/reviews/02.avif", "/reviews/03.avif", "/reviews/04.avif", "/reviews/05.avif", "/reviews/06.avif"];

  return (
    <div className="w-full flex gap-6 snap-x snap-mandatory overflow-x-auto pb-10">
      <ReviewHeader />
      {images.map((src, index) => (
        <ReviewImage key={index} src={src} />
      ))}
    </div>
  );
}
