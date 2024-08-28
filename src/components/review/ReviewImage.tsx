export default function ReviewImage({src}: { src: string }) {
  return (
    <div className="snap-center shrink-0 first:pl-8 last:pr-8">
      <img
        src={src}
        alt={'Отзыв о работе'}
        className="shrink-0 w-80 h-40 rounded-lg shadow-xl bg-white"
      />
    </div>
  );
}