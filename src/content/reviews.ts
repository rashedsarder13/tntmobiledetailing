/**
 * GENUINE customer reviews only, copied word-for-word from TNT's Facebook,
 * Google or Yelp pages, with the reviewer's permission where appropriate.
 *
 * While this list is empty the Reviews section links visitors to the
 * live review pages instead of showing quotes. Never invent or edit a review.
 */
export type Review = {
  name: string;
  text: string;
  /** 1–5, only if the platform shows a star rating for this review. */
  rating?: number;
  source: "Facebook" | "Google" | "Yelp";
  url: string;
  /** e.g. "March 2026" */
  date?: string;
};

export const reviews: Review[] = [];
