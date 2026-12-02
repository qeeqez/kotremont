import {Expand, X} from "lucide-react";
import {useRef, useState, type RefObject} from "react";
import {ContentImage} from "@/components/ContentImage";
import {reviewAnchor, type Review, type ReviewImage} from "@/config/reviews";
import {m} from "@/paraglide/messages.js";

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
    <section className="site-width review-section" aria-label={m.review_section_label()}>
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
  const imageLabel = subject ? m.review_open_with_subject({subject}) : m.review_open_numbered({position});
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
            {m.review_open_screenshot()} <Expand size={16} aria-hidden="true" />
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
        <h2 id="review-dialog-title">{m.review_dialog_title()}</h2>
        <form method="dialog">
          <button type="submit" className="review-close" aria-label={m.review_dialog_close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </form>
      </div>
      {image && <ContentImage src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />}
    </dialog>
  );
}
