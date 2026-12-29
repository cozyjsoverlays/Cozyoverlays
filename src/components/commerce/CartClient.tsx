"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { cartRegularCents, cartSubtotalCents, useCart } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { formatCents } from "@/lib/money";
import { packThumbAlt } from "@/lib/seo";

/**
 * The cart page body. The basket lives in localStorage, so nothing renders
 * until after hydration - otherwise the server HTML (always an empty cart)
 * and the first client paint would disagree.
 */
export function CartClient() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className="py-20 text-center text-muted">Loading your bundle...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-2 text-muted">
          <ShoppingBag size={28} />
        </span>
        <h2 className="mt-5 text-xl font-extrabold text-heading">Your bundle is empty</h2>
        <p className="mt-2 text-body">Find a cozy world for your channel.</p>
        <Link
          href="/bundles"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-ink-sm"
        >
          Build your bundle <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotalCents(items);
  const regular = cartRegularCents(items);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <ul className="space-y-3">
        {items.map((i) => (
          <li
            key={i.slug}
            className="flex items-center gap-4 rounded-2xl border border-subtle bg-surface/40 p-3"
          >
            <Link
              href={`/shop/${i.slug}`}
              className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl"
            >
              <Image
                src={i.image}
                alt={packThumbAlt(i.name)}
                fill
                sizes="112px"
                className="object-cover"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${i.slug}`}
                className="line-clamp-2 text-sm font-bold text-heading hover:text-lavender"
              >
                {i.name}
              </Link>
              <p className="mt-1 text-xs text-muted">Digital download, sent by email</p>
            </div>
            <span className="flex shrink-0 flex-col items-end">
              <span className="font-extrabold text-heading">
                {formatCents(i.priceCents, i.currency)}
              </span>
              {i.regularCents > i.priceCents && (
                <s className="text-xs text-muted">{formatCents(i.regularCents, i.currency)}</s>
              )}
            </span>
            <button
              type="button"
              onClick={() => remove(i.slug)}
              aria-label={`Remove ${i.name}`}
              className="shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-burgundy"
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
        <li className="pt-2">
          <button
            type="button"
            onClick={clear}
            className="text-xs font-bold text-muted hover:text-burgundy"
          >
            Empty the bundle
          </button>
        </li>
      </ul>

      <aside className="h-fit rounded-2xl border border-subtle bg-surface/40 p-5 lg:sticky lg:top-28">
        <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between text-body">
            <dt>
              {items.length} pack{items.length === 1 ? "" : "s"}
            </dt>
            <dd>{formatCents(regular)}</dd>
          </div>
          {regular > subtotal && (
            <div className="flex justify-between text-body">
              <dt>You save</dt>
              <dd className="font-semibold text-burgundy">-{formatCents(regular - subtotal)}</dd>
            </div>
          )}
          <div className="flex justify-between text-body">
            <dt>Delivery</dt>
            <dd>By email, a few hours</dd>
          </div>
        </dl>
        <div className="mt-4 flex items-baseline justify-between border-t border-subtle pt-4">
          <span className="font-bold text-heading">Total</span>
          <span className="text-2xl font-extrabold text-lavender">{formatCents(subtotal)}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-ink-sm"
        >
          Checkout <ArrowRight size={16} />
        </Link>
        <Link
          href="/bundles"
          className="mt-3 block text-center text-xs font-bold text-lavender hover:text-burgundy"
        >
          Add more packs
        </Link>
      </aside>
    </div>
  );
}
