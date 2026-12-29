import { getAllProductsSync } from "@/lib/products";
import { reviewsForPack, withRating, type RatedProduct } from "@/lib/reviews";

/** Every best seller has been reviewed, so it always has a rating. */
export type BestSeller = RatedProduct & { rating: number };

/**
 * The shop's sales per pack are not in the catalog. Only buyers can review on
 * Etsy, so the number of reviews stands in for them, and the page says so.
 * Ties go to the pack reviewed most recently.
 */
export function bestSellers(limit: number): BestSeller[] {
  return getAllProductsSync()
    .flatMap((p) => {
      const newest = reviewsForPack(p.slug, p.category).own[0]?.date;
      const { rating, ...rated } = withRating(p);
      return newest && rating !== null ? [{ newest, pack: { ...rated, rating } }] : [];
    })
    .sort((a, b) => b.pack.reviewCount - a.pack.reviewCount || b.newest.localeCompare(a.newest))
    .slice(0, limit)
    .map(({ pack }) => pack);
}
