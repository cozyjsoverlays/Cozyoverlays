"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { cartRegularCents, cartSubtotalCents, useCart } from "@/store/cart";
import { SITE_SALE_PERCENT } from "@/data/site";
import { etsyImage } from "@/lib/etsy-image";
import { formatCents } from "@/lib/money";
import { useHydrated } from "@/lib/use-hydrated";

/** Empty rows shown before there is anything in the bundle. */
const PLACEHOLDERS = 2;

/**
 * What is in the bundle, what it costs and the way to checkout. Used by the
 * box on the bundles page and by the drawer on every other page.
 */
export function BundleContents({ onLeave }: { onLeave?: () => void }) {
  const stored = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const hydrated = useHydrated();
  // The bundle lives in the browser, so the server always renders it empty.
  const items = hydrated ? stored : [];

  const total = cartSubtotalCents(items);
  const regular = cartRegularCents(items);
  const empty = items.length === 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <p className="text-sm text-body" aria-live="polite">
        {empty
          ? `Add a pack and save ${SITE_SALE_PERCENT}%. Every pack you add gets the same price cut.`
          : `You save ${formatCents(regular - total)} on ${items.length} ${items.length === 1 ? "pack" : "packs"}.`}
      </p>
      <div className="mt-3 h-2 shrink-0 overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500"
          style={{ width: empty ? "0%" : "100%" }}
        />
      </div>

      <ul className="-mr-2 mt-5 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain pr-2">
        {items.map((item) => (
          <li key={item.slug} className="flex items-center gap-3">
            <Image
              src={etsyImage(item.image, "thumb")}
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${item.slug}`}
                onClick={onLeave}
                className="line-clamp-2 text-sm font-semibold leading-snug text-heading hover:text-lavender"
              >
                {item.name}
              </Link>
              <p className="mt-1 flex items-baseline gap-2 text-sm">
                <span className="font-bold text-burgundy">
                  {formatCents(item.priceCents, item.currency)}
                </span>
                {item.regularCents > item.priceCents && (
                  <s className="text-xs text-muted">
                    {formatCents(item.regularCents, item.currency)}
                  </s>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => remove(item.slug)}
              aria-label={`Remove ${item.name}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-heading"
            >
              <X size={17} />
            </button>
          </li>
        ))}
        {Array.from({ length: Math.max(0, PLACEHOLDERS - items.length) }, (_, i) => (
          <li key={i} aria-hidden className="flex items-center gap-3">
            <span className="h-16 w-16 shrink-0 rounded-xl bg-surface-2" />
            <span className="flex-1 space-y-2">
              <span className="block h-3 w-4/5 rounded-full bg-surface-2" />
              <span className="block h-3 w-1/3 rounded-full bg-surface-2" />
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-subtle pt-4">
        <p className="flex items-baseline justify-between">
          <span className="font-bold text-heading">Total</span>
          <span className="flex items-baseline gap-2">
            {regular > total && <s className="text-sm text-muted">{formatCents(regular)}</s>}
            <span className="text-2xl font-extrabold text-heading">{formatCents(total)}</span>
          </span>
        </p>
        {empty ? (
          <span className="mt-4 flex w-full items-center justify-center rounded-full bg-surface-2 px-6 py-3.5 text-sm font-bold text-muted">
            Your bundle is empty
          </span>
        ) : (
          <Link
            href="/checkout"
            onClick={onLeave}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-ink-sm hover:bg-burgundy"
          >
            Checkout <ArrowRight size={16} aria-hidden />
          </Link>
        )}
        <p className="mt-3 text-center text-xs text-muted">
          Pay with PayPal. We email your files, usually within a few hours.
        </p>
      </div>
    </div>
  );
}
