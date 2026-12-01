import {m} from "../paraglide/messages.js";

export type ReviewImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Review = {
  id: string;
  subject?: string;
  author?: string;
} & ({text: string; image?: ReviewImage} | {text?: never; image: ReviewImage});

function reviewImage(id: string): ReviewImage {
  return {
    src: "/reviews/" + id + ".avif",
    alt: m.review_image_alt(),
    width: 1200,
    height: 1600,
  };
}

export function getReviews(): readonly Review[] {
  return [
    {id: "01", subject: m.review_01_subject(), text: m.review_01_text(), image: reviewImage("01")},
    {id: "02", subject: m.review_02_subject(), text: m.review_02_text(), image: reviewImage("02")},
    {id: "03", subject: m.review_03_subject(), text: m.review_03_text(), image: reviewImage("03")},
    {id: "04", subject: m.review_04_subject(), text: m.review_04_text(), image: reviewImage("04")},
    {id: "05", subject: m.review_05_subject(), text: m.review_05_text(), image: reviewImage("05")},
    {id: "06", subject: m.review_06_subject(), text: m.review_06_text(), image: reviewImage("06")},
  ];
}

export function getFeaturedReviews(): readonly Review[] {
  return getReviews().filter(({id, text}) => (id === "03" || id === "05") && text);
}

export function reviewAnchor(id: Review["id"]) {
  return "review-" + id;
}
