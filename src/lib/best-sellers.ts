import { getAllProductsSync, toCardProduct, type ProductDTO } from "@/lib/products";
import { packShortName } from "@/lib/meta";
import { reviewsForPack } from "@/lib/reviews";

export interface BestSeller extends ProductDTO {
  rating: number;
  reviewCount: number;
  /** Percent off, null when the pack is at full price. */
  saleOff: number | null;
}

/**
 * The shop's sales per pack are not in the catalog. Only buyers can review on
 * Etsy, so the number of reviews stands in for them, and the page says so.
 * Ties go to the pack reviewed most recently.
 */
export function bestSellers(limit: number): BestSeller[] {
  return getAllProductsSync()
    .flatMap((p) => {
      const { own, average, listingUrl } = reviewsForPack(p.slug, p.category);
      if (average === null) return [];
      return [{ p, own, average, listingUrl }];
    })
    .sort(
      (a, b) =>
        b.own.length - a.own.length || b.own[0].date.localeCompare(a.own[0].date),
    )
    .slice(0, limit)
    .map(({ p, own, average, listingUrl }) => ({
      ...toCardProduct(p),
      name: packShortName(p.name),
      // Some packs have no direct link of their own; the reviews know it.
      etsyUrl: listingUrl,
      rating: average,
      reviewCount: own.length,
      saleOff:
        p.compareAtCents && p.compareAtCents > p.priceCents
          ? Math.round(100 - (p.priceCents / p.compareAtCents) * 100)
          : null,
    }));
}
