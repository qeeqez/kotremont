import {Expand, X} from "lucide-react";
import {useCallback, useEffect, useMemo, useRef, useState, type RefObject} from "react";
import {ContentImage} from "@/components/ContentImage";
import {reviewAnchor, type Review, type ReviewImage} from "@/config/reviews";
import {m} from "@/paraglide/messages.js";

type OpenReview = (image: ReviewImage, trigger: HTMLButtonElement) => void;

// Entries shown before scroll-based progressive disclosure kicks in. The full
// list is always server-rendered (SEO); collapsing extras is enhancement-only
// and happens after hydration, so crawlers and no-JS visitors see every entry.
const INITIAL_VISIBLE = 9;
const REVEAL_STEP = 9;

export function ReviewGallery({entries}: {entries: readonly Review[]}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ReviewImage>();
  const anchors = useMemo(() => entries.map((entry) => reviewAnchor(entry.id)), [entries]);
  const {visibleCount, sentinel} = useProgressiveDisclosure(anchors);

  function open(image: ReviewImage, trigger: HTMLButtonElement) {
    trigger.focus({preventScroll: true});
    setSelected(image);
    dialog.current?.showModal();
  }

  return (
    <section className="site-width review-section" aria-label={m.review_section_label()}>
      <ul className="review-grid">
        {entries.map((review, index) => (
          <li key={review.id} id={reviewAnchor(review.id)} hidden={index >= visibleCount}>
            <ReviewEntry review={review} position={index + 1} open={open} />
          </li>
        ))}
      </ul>
      {visibleCount < entries.length && <div ref={sentinel} aria-hidden="true" />}
      <ReviewPreview dialog={dialog} image={selected} />
    </section>
  );
}

function initialVisibleCount(anchors: readonly string[]) {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined" || anchors.length <= INITIAL_VISIBLE)
    return anchors.length;
  const hashIndex = anchors.findIndex((anchor) => anchor === window.location.hash.slice(1));
  return Math.max(INITIAL_VISIBLE, hashIndex + 1);
}

function useProgressiveDisclosure(anchors: readonly string[]) {
  const count = anchors.length;
  const [visibleCount, setVisibleCount] = useState(() => initialVisibleCount(anchors));
  const sentinel = useRef<HTMLDivElement>(null);
  const revealNext = useCallback(() => {
    setVisibleCount((current) => Math.min(current + REVEAL_STEP, count));
  }, [count]);
  const revealHashTarget = useCallback(() => {
    const hash = window.location.hash.slice(1);
    const index = anchors.findIndex((anchor) => anchor === hash);
    if (index < 0) return;
    setVisibleCount((current) => Math.max(current, index + 1));
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({block: "nearest"}));
  }, [anchors]);
  useEffect(() => {
    if (count <= INITIAL_VISIBLE) return;
    window.addEventListener("hashchange", revealHashTarget);
    return () => window.removeEventListener("hashchange", revealHashTarget);
  }, [count, revealHashTarget]);
  useEffect(() => {
    if (visibleCount >= count) return;
    const node = sentinel.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (records) => {
        if (records.some((record) => record.isIntersecting)) revealNext();
      },
      {rootMargin: "800px"}
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visibleCount, count, revealNext]);
  return {visibleCount, sentinel};
}

function ReviewCopy({subject, text, author}: {subject?: string; text?: string; author?: string}) {
  if (!subject && !text && !author) return null;
  return (
    <div className="review-copy">
      {subject && <h2>{subject}</h2>}
      {text && (
        <blockquote>
          <p>{text}</p>
        </blockquote>
      )}
      {author && <p className="review-author">{author}</p>}
    </div>
  );
}

function ReviewEntry({review, position, open}: {review: Review; position: number; open: OpenReview}) {
  const {subject, text, author, image} = review;
  const imageLabel = subject ? m.review_open_with_subject({subject}) : m.review_open_numbered({position});
  const base = image?.src.replace(/\.avif$/, "");
  const cardSizes = text ? "44px" : "(max-width: 600px) 90vw, (max-width: 820px) 45vw, 360px";
  return (
    <article className="review-entry">
      <ReviewCopy subject={subject} text={text} author={author} />
      {image && base && (
        <button
          type="button"
          className="review-card"
          aria-haspopup="dialog"
          aria-label={imageLabel}
          onClick={({currentTarget}) => open(image, currentTarget)}
        >
          <ContentImage
            src={`${image.thumbBase}.webp`}
            avifSrcSet={`${image.thumbBase}.avif 160w, ${base}.avif 1200w`}
            webpSrcSet={`${image.thumbBase}.webp 160w, ${base}.webp 1200w`}
            srcSet={`${image.thumbBase}.webp 160w, ${base}.webp 1200w`}
            sizes={cardSizes}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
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
