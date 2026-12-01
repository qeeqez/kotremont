import {Expand, X} from "lucide-react";
import {useRef, useState, type RefObject} from "react";
import {ContentImage} from "@/components/ContentImage";
import {reviewAnchor, type Review, type ReviewImage} from "@/config/reviews";

type OpenReview = (image: ReviewImage, trigger: HTMLButtonElement) => void;

export function ReviewGallery({entries}: {entries: readonly Review[]}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ReviewImage>();

  function open(image: ReviewImage, trigger: HTMLButtonElement) {
    trigger.focus({preventScroll: true});
    setSelected(image);
    dialog.current?.showModal();
  }

  return (
    <section className="site-width review-section" aria-label="Отзывы о ремонтных работах">
      <ul className="review-grid">
        {entries.map((review, index) => (
          <li key={review.id} id={reviewAnchor(review.id)}>
            <ReviewEntry review={review} position={index + 1} open={open} />
          </li>
        ))}
      </ul>
      <ReviewPreview dialog={dialog} image={selected} />
    </section>
  );
}

function ReviewEntry({review, position, open}: {review: Review; position: number; open: OpenReview}) {
  const {subject, text, author, image} = review;
  const imageLabel = subject ? "Открыть скриншот отзыва «" + subject + "»" : "Открыть скриншот отзыва " + position;
  return (
    <article className="review-entry">
      {(subject || text || author) && (
        <div className="review-copy">
          {subject && <h2>{subject}</h2>}
          {text && (
            <blockquote>
              <p>{text}</p>
            </blockquote>
          )}
          {author && <p className="review-author">{author}</p>}
        </div>
      )}
      {image && (
        <button
          type="button"
          className="review-card"
          aria-haspopup="dialog"
          aria-label={imageLabel}
          onClick={({currentTarget}) => open(image, currentTarget)}
        >
          <ContentImage src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
          <span>
            Открыть скриншот <Expand size={16} aria-hidden="true" />
          </span>
        </button>
      )}
    </article>
  );
}

function ReviewPreview({dialog, image}: {dialog: RefObject<HTMLDialogElement | null>; image?: ReviewImage}) {
  return (
    <dialog ref={dialog} className="review-dialog" aria-labelledby="review-dialog-title" closedby="any">
      <div className="review-dialog-header">
        <h2 id="review-dialog-title">Отзыв клиента</h2>
        <form method="dialog">
          <button type="submit" className="review-close" aria-label="Закрыть отзыв">
            <X size={22} aria-hidden="true" />
          </button>
        </form>
      </div>
      {image && <ContentImage src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />}
    </dialog>
  );
}
