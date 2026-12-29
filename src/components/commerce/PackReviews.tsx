"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { StarRating } from "@/components/commerce/StarRating";
import type { OtherPackReview, PackReview } from "@/lib/reviews";

const PER_PAGE = 5;

const SORTS = {
  recent: "Most recent",
  highest: "Highest rating",
  lowest: "Lowest rating",
} as const;
type Sort = keyof typeof SORTS;

function longDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ReviewRow({ review }: { review: PackReview | OtherPackReview }) {
  return (
    <li className="border-t border-subtle py-6">
      <div className="flex items-center justify-between gap-4">
        <StarRating value={review.stars} />
        <time dateTime={review.date} className="text-xs text-muted">
          {longDate(review.date)}
        </time>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lavender/15 text-sm font-bold uppercase text-lavender"
        >
          {review.name.charAt(0)}
        </span>
        <span className="text-sm font-bold text-heading">{review.name}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-lavender/15 px-2 py-0.5 text-[11px] font-bold text-ink">
          <BadgeCheck size={12} aria-hidden /> Bought on Etsy
        </span>
      </div>
      {review.text && (
        <p className="mt-3 max-w-3xl text-pretty text-[15px] leading-relaxed text-body">
          {review.text}
        </p>
      )}
      {"packSlug" in review && (
        <p className="mt-2 text-xs text-muted">
          About{" "}
          <Link
            href={`/shop/${review.packSlug}`}
            className="font-bold text-lavender hover:text-burgundy"
          >
            {review.packName}
          </Link>
        </p>
      )}
    </li>
  );
}

export function PackReviews({
  own,
  average,
  others,
  etsyUrl,
  shop,
}: {
  own: PackReview[];
  average: number | null;
  others: OtherPackReview[];
  /** This pack's listing, or the shop's reviews when it has none. */
  etsyUrl: string;
  shop: { average: string; count: number };
}) {
  const [sort, setSort] = useState<Sort>("recent");
  const [page, setPage] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const hasOwn = average !== null;
  const count = own.length;
  const sorted =
    sort === "recent"
      ? own
      : [...own].sort((a, b) =>
          sort === "highest" ? b.stars - a.stars : a.stars - b.stars,
        );
  const pages = Math.ceil(count / PER_PAGE);
  const shown: (PackReview | OtherPackReview)[] = hasOwn
    ? sorted.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
    : others;

  const goTo = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-extrabold text-heading">
        Customer reviews
      </h2>

      <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col items-center gap-2 text-center">
          <StarRating value={average ?? Number(shop.average)} size={22} />
          <p className="text-lg font-bold text-heading">
            {average?.toFixed(1) ?? shop.average} out of 5
          </p>
          <p className="text-sm text-muted">
            {hasOwn
              ? `Based on ${count} Etsy ${count === 1 ? "review" : "reviews"} of this pack`
              : `Whole shop, ${shop.count} reviews on Etsy`}
          </p>
        </div>

        {hasOwn ? (
          <ul className="mx-auto flex flex-col gap-1.5 md:border-x md:border-subtle md:px-10">
            {[5, 4, 3, 2, 1].map((stars) => {
              const n = own.filter((r) => r.stars === stars).length;
              return (
                <li key={stars} className="flex items-center gap-3">
                  <StarRating value={stars} size={14} label={`${stars} stars`} />
                  <span
                    aria-hidden
                    className="h-2.5 w-32 overflow-hidden rounded-full bg-lavender/15"
                  >
                    <span
                      className="block h-full rounded-full bg-lavender"
                      style={{ width: `${(n / count) * 100}%` }}
                    />
                  </span>
                  <span className="w-5 text-sm tabular-nums text-muted">{n}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mx-auto max-w-xs text-pretty text-center text-sm text-body md:border-x md:border-subtle md:px-10">
            This pack has no review of its own yet. Here is what buyers said
            about other packs from the shop.
          </p>
        )}

        <div className="flex justify-center">
          <a
            href={etsyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-subtle bg-surface px-6 py-3 text-sm font-bold text-heading transition-colors hover:border-lavender/60"
          >
            Read them on Etsy <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </div>

      <div ref={listRef} className="mt-10">
        {count > 1 && (
          <label className="mb-4 inline-flex items-center gap-2 text-sm text-muted">
            Sort by
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as Sort);
                setPage(0);
              }}
              className="rounded-full border border-subtle bg-surface px-4 py-2 text-sm font-bold text-heading"
            >
              {Object.entries(SORTS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        )}
        <ul className="border-b border-subtle">
          {shown.map((r) => (
            <ReviewRow key={r.id} review={r} />
          ))}
        </ul>
        {pages > 1 && (
          <nav aria-label="Review pages" className="mt-6 flex justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Reviews page ${i + 1}`}
                aria-current={i === page ? "page" : undefined}
                className={`h-10 w-10 rounded-full border text-sm font-bold transition-colors ${
                  i === page
                    ? "border-lavender bg-lavender text-paper"
                    : "border-subtle bg-surface text-heading hover:border-lavender/60"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
