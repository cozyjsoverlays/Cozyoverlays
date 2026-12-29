"use client";

import { useEffect, useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { BundleContents } from "@/components/commerce/BundleContents";
import { PackTile } from "@/components/commerce/PackTile";
import { PRODUCT_FILTERS } from "@/components/commerce/ProductGrid";
import { cartSubtotalCents, useCart } from "@/store/cart";
import { clsx } from "@/lib/clsx";
import { groupPacks } from "@/lib/group-packs";
import { formatCents } from "@/lib/money";
import type { RatedProduct } from "@/lib/reviews";
import { useHydrated } from "@/lib/use-hydrated";

const PAGE = 24;

interface BundleBuilderProps {
  /** Ready-made bundles of five packs. */
  megas: RatedProduct[];
  packs: RatedProduct[];
}

/** Packs on the left, "Your bundle" following the reader on the right. */
export function BundleBuilder({ megas, packs }: BundleBuilderProps) {
  const [filter, setFilter] = useState("all");
  const [shown, setShown] = useState(PAGE);
  const setOnPage = useCart((s) => s.setOnPage);

  // The box is on screen here, so adding a pack does not open the drawer.
  useEffect(() => {
    setOnPage(true);
    return () => setOnPage(false);
  }, [setOnPage]);

  const groups = useMemo(
    () => groupPacks(filter === "all" ? packs : packs.filter((p) => p.category === filter), packs),
    [filter, packs],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px] xl:gap-10">
      <div className="min-w-0">
        <h2 className="text-2xl font-extrabold text-heading md:text-3xl">Mega bundles</h2>
        <p className="mt-2 text-body">Five full animated packs of one style in a single download.</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
          {megas.map((pack, i) => (
            <li key={pack.slug}>
              <PackTile pack={pack} eager={i < 3} buttons />
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-extrabold text-heading md:text-3xl">
          Build your own bundle
        </h2>
        <p className="mt-2 text-body">
          Mix any packs you like. Pick the character or the color right on the card.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {PRODUCT_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setShown(PAGE);
              }}
              className={clsx(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                filter === f.id
                  ? "border-transparent bg-primary text-on-primary"
                  : "border-subtle bg-surface text-body hover:border-lavender",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
          {groups.slice(0, shown).map((g) => (
            <li key={g.key}>
              <PackTile pack={g.lead} options={g.options} buttons />
            </li>
          ))}
        </ul>
        {shown < groups.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="rounded-full border border-subtle bg-surface px-7 py-3 text-sm font-bold text-heading hover:border-lavender"
            >
              Show more packs
            </button>
          </div>
        )}
      </div>

      <aside
        aria-labelledby="your-bundle"
        className="sticky top-24 hidden h-fit max-h-[calc(100vh-7.5rem)] flex-col rounded-2xl border border-subtle bg-surface p-6 shadow-card lg:flex"
      >
        <h2 id="your-bundle" className="mb-2 text-xl font-extrabold text-heading">
          Your bundle
        </h2>
        <BundleContents />
      </aside>

      <BundleBar />
    </div>
  );
}

/** On a phone the bundle is a bar at the bottom that opens the drawer. */
function BundleBar() {
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.openCart);
  const hydrated = useHydrated();
  const count = hydrated ? items.length : 0;

  return (
    <div className="sticky bottom-4 z-30 lg:hidden">
      <button
        type="button"
        onClick={openCart}
        className="flex w-full items-center gap-3 rounded-full bg-heading px-5 py-4 text-sm font-bold text-paper shadow-card"
      >
        <ShoppingBag size={18} aria-hidden />
        Your bundle
        <span className="rounded-full bg-primary px-2 text-xs leading-5 text-on-primary">{count}</span>
        <span className="ml-auto">{formatCents(hydrated ? cartSubtotalCents(items) : 0)}</span>
      </button>
    </div>
  );
}
