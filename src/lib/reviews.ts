import etsyReviews from "@/data/etsy-reviews.json";
import { ETSY_SHOP_HOST } from "@/lib/etsy-url";
import { packShortName } from "@/lib/meta";
import { getCatalogPacks, toCardProduct, type ProductDTO } from "@/lib/products";
import type { Pack } from "@/lib/types";

/**
 * Reviews left on Etsy by people who bought the pack, copied word for word
 * into src/data/etsy-reviews.json. Every one is kept, the 3-star ones too, so
 * the averages are the real ones. `text` is null where the buyer only typed
 * filler ("."): the rating still counts.
 */
interface EtsyReview {
  id: string;
  name: string;
  /** ISO date. */
  date: string;
  stars: number;
  text: string | null;
  /** Etsy listing the review was left on. */
  listing: string;
  /** Etsy's id for that listing's picture at the time. */
  image: string;
}

export interface PackReview {
  id: string;
  name: string;
  date: string;
  stars: number;
  text: string | null;
}

/** A review of another pack, so it always carries that pack's name. */
export interface OtherPackReview extends PackReview {
  packSlug: string;
  packName: string;
}

const REVIEWS = etsyReviews as EtsyReview[];
const PACKS = getCatalogPacks();

function assetId(url: string | undefined): string | null {
  return (url ?? "").match(/\/(\d{9,})\//)?.[1] ?? null;
}

/**
 * Listing id -> pack. The picture decides first: it shows what the buyer
 * bought, while a few packs link to a sibling's listing. The link decides for
 * the listings whose picture is not on the site.
 */
const PACK_BY_LISTING: Map<string, Pack> = (() => {
  const byImage = new Map<string, Pack>();
  const byLink = new Map<string, Pack>();
  for (const pack of PACKS) {
    for (const url of [pack.image, ...(pack.images ?? [])]) {
      const id = assetId(url);
      if (id && !byImage.has(id)) byImage.set(id, pack);
    }
    const listing = pack.etsy?.match(/\/listing\/(\d+)/)?.[1];
    if (listing) byLink.set(listing, pack);
  }

  const found = new Map<string, Pack>();
  for (const r of REVIEWS) {
    const pack = byImage.get(r.image);
    if (pack && !found.has(r.listing)) found.set(r.listing, pack);
  }
  for (const r of REVIEWS) {
    const pack = byLink.get(r.listing);
    if (pack && !found.has(r.listing)) found.set(r.listing, pack);
  }
  return found;
})();

const toPackReview = ({ id, name, date, stars, text }: EtsyReview): PackReview => ({
  id,
  name,
  date,
  stars,
  text,
});

export interface PackReviews {
  /** Reviews of this very pack, newest first. */
  own: PackReview[];
  /** Plain mean of `own`, null when there are none. */
  average: number | null;
  /** The Etsy listing the reviews were left on, when it is known. */
  listingUrl: string | null;
  /** For a pack with no review yet: recent ones of similar packs. */
  others: OtherPackReview[];
}

/** A product with its own Etsy rating, for the compact cards. */
export interface RatedProduct extends ProductDTO {
  /** Null while nobody has reviewed it. */
  rating: number | null;
  reviewCount: number;
}

export function withRating(p: ProductDTO): RatedProduct {
  const { own, average, listingUrl } = reviewsForPack(p.slug, p.category);
  return {
    ...toCardProduct(p),
    name: packShortName(p.name),
    // Some packs have no direct link of their own; the reviews know it.
    etsyUrl: listingUrl ?? p.etsyUrl,
    rating: average,
    reviewCount: own.length,
  };
}

export function reviewsForPack(slug: string, category: string): PackReviews {
  const mine = REVIEWS.filter((r) => PACK_BY_LISTING.get(r.listing)?.slug === slug);
  if (mine.length > 0) {
    return {
      own: mine.map(toPackReview),
      average: mine.reduce((sum, r) => sum + r.stars, 0) / mine.length,
      listingUrl: `https://${ETSY_SHOP_HOST}/listing/${mine[0].listing}`,
      others: [],
    };
  }

  // Same theme first, then the newest, one per pack. Not filtered by rating.
  const seen = new Set<string>();
  const others = REVIEWS.flatMap((r) => {
    const pack = PACK_BY_LISTING.get(r.listing);
    if (!pack || !r.text || r.text.length < 30) return [];
    return [{ review: r, pack }];
  })
    .sort(
      (a, b) =>
        Number(b.pack.category === category) - Number(a.pack.category === category),
    )
    .filter(({ pack }) => !seen.has(pack.slug) && seen.add(pack.slug))
    .slice(0, 4)
    .map(({ review, pack }) => ({
      ...toPackReview(review),
      packSlug: pack.slug,
      packName: pack.name,
    }));

  return { own: [], average: null, listingUrl: null, others };
}
