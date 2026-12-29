import { StarRating } from "@/components/commerce/StarRating";
import { SitePrice } from "@/components/commerce/SitePrice";
import { SITE } from "@/data/site";
import { REVIEW_SUMMARY } from "@/data/reviews";
import type { RatedProduct } from "@/lib/reviews";

/** Shop, name, price and rating: the top of a pack page and of the quick view. */
export function PackTitle({
  pack,
  heading,
  reviewsHref,
}: {
  pack: RatedProduct;
  /** The h1 of the page, or the h2 of the popup. */
  heading: React.ReactNode;
  reviewsHref?: string;
}) {
  const rating = (
    <>
      <StarRating value={pack.rating ?? Number(REVIEW_SUMMARY.average)} />
      <span className="font-bold text-heading">
        {pack.rating?.toFixed(1) ?? REVIEW_SUMMARY.average}
      </span>
      {pack.rating !== null
        ? `${pack.reviewCount} ${pack.reviewCount === 1 ? "review" : "reviews"}`
        : `shop rating · ${REVIEW_SUMMARY.count} reviews on Etsy`}
    </>
  );
  const row = "mt-2.5 flex w-fit flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted";

  return (
    <div>
      <p className="text-sm text-muted">{SITE.shop}</p>
      <div className="mt-1.5 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-1 basis-60">{heading}</div>
        <SitePrice pack={pack} stacked className="text-2xl" />
      </div>
      {reviewsHref ? (
        <a href={reviewsHref} className={`${row} hover:text-heading`}>
          {rating}
        </a>
      ) : (
        <p className={row}>{rating}</p>
      )}
    </div>
  );
}
