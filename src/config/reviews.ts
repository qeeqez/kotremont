import {m} from "../paraglide/messages.js";
import {featuredReviewIds, reviewAnchor, reviewIds} from "./identifiers";

export {reviewAnchor};

export type ReviewImage = {
  src: string;
  thumbBase: string;
  alt: string;
  width: number;
  height: number;
};

export type Review = {
  id: string;
  subject?: string;
  author?: string;
} & ({text: string; image?: ReviewImage} | {text?: never; image: ReviewImage});

const reviewCopy: Record<string, {subject: () => string; text: () => string}> = {
  "01": {subject: () => m.review_01_subject(), text: () => m.review_01_text()},
  "02": {subject: () => m.review_02_subject(), text: () => m.review_02_text()},
  "03": {subject: () => m.review_03_subject(), text: () => m.review_03_text()},
  "04": {subject: () => m.review_04_subject(), text: () => m.review_04_text()},
  "05": {subject: () => m.review_05_subject(), text: () => m.review_05_text()},
  "06": {subject: () => m.review_06_subject(), text: () => m.review_06_text()},
};

function reviewImage(id: string, subject?: string): ReviewImage {
  return {
    src: "/reviews/" + id + ".avif",
    thumbBase: "/reviews/" + id + "-thumb",
    alt: subject ? m.review_image_alt_with_subject({subject}) : m.review_image_alt(),
    width: 1200,
    height: 1600,
  };
}

export function getReviews(): readonly Review[] {
  return reviewIds.map((id) => {
    const copy = reviewCopy[id];
    const subject = copy.subject();
    return {id, subject, text: copy.text(), image: reviewImage(id, subject)};
  });
}

export function getFeaturedReviews(): readonly Review[] {
  return getReviews().filter(({id, text}) => (featuredReviewIds as readonly string[]).includes(id) && text);
}
