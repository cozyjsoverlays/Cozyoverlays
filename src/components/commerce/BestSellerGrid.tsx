"use client";

import { useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { BestSeller } from "@/lib/best-sellers";
import { PackTile } from "@/components/commerce/PackTile";
import { PRODUCT_FILTERS } from "@/components/commerce/ProductGrid";
import { percentOff } from "@/lib/site-price";

const SORTS = {
  best: "Most reviewed",
  rating: "Highest rating",
  low: "Price, low to high",
  high: "Price, high to low",
} as const;
type Sort = keyof typeof SORTS;

const COMPARE: Record<Sort, ((a: BestSeller, b: BestSeller) => number) | null> = {
  best: null, // the order the page arrives in
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  low: (a, b) => a.sitePriceCents - b.sitePriceCents,
  high: (a, b) => b.sitePriceCents - a.sitePriceCents,
};

export function BestSellerGrid({ packs }: { packs: BestSeller[] }) {
  const [sort, setSort] = useState<Sort>("best");
  const [saleOnly, setSaleOnly] = useState(false);
  const [themes, setThemes] = useState<string[]>([]);
  const panel = useRef<HTMLDialogElement>(null);

  const themeOptions = PRODUCT_FILTERS.map((f) => ({
    ...f,
    count: packs.filter((p) => p.category === f.id).length,
  })).filter((f) => f.count > 0);

  const shown = packs.filter(
    (p) =>
      (!saleOnly || percentOff(p) !== null) &&
      (themes.length === 0 || themes.includes(p.category)),
  );
  const compare = COMPARE[sort];
  if (compare) shown.sort(compare);

  const active = themes.length + Number(saleOnly);
  const clear = () => {
    setSaleOnly(false);
    setThemes([]);
  };
  const count = `${shown.length} ${shown.length === 1 ? "pack" : "packs"}`;

  return (
    <div>
      <h2 className="sr-only">Packs</h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((pack, i) => (
          <li key={pack.slug}>
            <PackTile pack={pack} eager={i < 4} />
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="py-16 text-center text-body">
          No best seller matches these filters.{" "}
          <button type="button" onClick={clear} className="font-bold text-lavender">
            Clear filters
          </button>
        </p>
      )}

      {/* Follows the reader down the grid and stops where the grid ends. */}
      <div className="pointer-events-none sticky bottom-5 z-30 mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => panel.current?.showModal()}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-heading px-7 py-4 text-sm font-bold text-paper shadow-ink transition-transform hover:-translate-y-0.5"
        >
          <SlidersHorizontal size={17} aria-hidden /> Filter and sort
          {active > 0 && (
            <span className="rounded-full bg-primary px-2 text-xs leading-5 text-on-primary">
              {active}
            </span>
          )}
        </button>
      </div>

      <dialog
        ref={panel}
        aria-label="Filter and sort"
        // A click on the backdrop lands on the dialog itself.
        onClick={(e) => e.target === e.currentTarget && panel.current?.close()}
        className="filter-panel"
      >
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-heading">Filter and sort</h2>
            <button
              type="button"
              onClick={() => panel.current?.close()}
              aria-label="Close"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-subtle text-heading"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 flex-1 overflow-y-auto overscroll-contain pr-3">
            <fieldset>
              <legend className="text-sm font-bold text-heading">Sort by</legend>
              {(Object.keys(SORTS) as Sort[]).map((key) => (
                <label key={key} className="flex cursor-pointer items-center gap-3 py-2 text-sm text-body">
                  <input
                    type="radio"
                    name="best-seller-sort"
                    checked={sort === key}
                    onChange={() => setSort(key)}
                    className="h-4 w-4 accent-lavender"
                  />
                  {SORTS[key]}
                </label>
              ))}
            </fieldset>

            <fieldset className="mt-5 border-t border-subtle pt-5">
              <legend className="float-left mb-1 w-full text-sm font-bold text-heading">Price</legend>
              <label className="flex w-full cursor-pointer items-center gap-3 py-2 text-sm text-body">
                <input
                  type="checkbox"
                  checked={saleOnly}
                  onChange={(e) => setSaleOnly(e.target.checked)}
                  className="h-4 w-4 accent-lavender"
                />
                On sale only
              </label>
            </fieldset>

            <fieldset className="mt-5 border-t border-subtle pt-5">
              <legend className="float-left mb-1 w-full text-sm font-bold text-heading">Theme</legend>
              {themeOptions.map((f) => (
                <label key={f.id} className="flex w-full cursor-pointer items-center gap-3 py-2 text-sm text-body">
                  <input
                    type="checkbox"
                    checked={themes.includes(f.id)}
                    onChange={(e) =>
                      setThemes((t) =>
                        e.target.checked ? [...t, f.id] : t.filter((x) => x !== f.id),
                      )
                    }
                    className="h-4 w-4 accent-lavender"
                  />
                  {f.label}
                  <span className="ml-auto text-xs text-muted">{f.count}</span>
                </label>
              ))}
            </fieldset>
          </div>

          <div className="mt-4 flex gap-3">
            {active > 0 && (
              <button
                type="button"
                onClick={clear}
                className="flex-1 rounded-full border border-subtle px-4 py-3 text-sm font-bold text-heading"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => panel.current?.close()}
              className="flex-1 rounded-full bg-primary px-4 py-3 text-sm font-bold text-on-primary"
            >
              Show {count}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
