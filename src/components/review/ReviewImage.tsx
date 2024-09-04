export default function ReviewImage({src}: { src: string }) {
  return (
    <div className="snap-center shrink-0 first:pl-8 last:pr-8">
      <img
        src={src}
        alt={'Отзыв о работе'}
        loading="lazy"
        className="shrink-0 object-contain w-60 h-80 rounded-lg shadow-xl backdrop-blur-md"
      />
    </div>
  );
}