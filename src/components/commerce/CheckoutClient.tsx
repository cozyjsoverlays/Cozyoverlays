"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, ShoppingBag, Info } from "lucide-react";
import { cartRegularCents, cartSubtotalCents, useCart, type CartItem } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { formatCents } from "@/lib/money";
import { trackCheckout, trackPurchase } from "@/lib/analytics";
import { packThumbAlt } from "@/lib/seo";
import { PAYPAL_CLIENT_ID, CONTACT_EMAIL, LINKS } from "@/data/site";
import { SiteBuyButton } from "@/components/commerce/SiteBuyButton";

/**
 * Checkout for the on-site basket.
 *
 * The site is a static export with no server, so payment runs entirely in the
 * browser through PayPal Smart Buttons and fulfillment is manual: PayPal mails
 * the shop each sale, and the packs go to the buyer's PayPal address. Until
 * PAYPAL_CLIENT_ID is set the page says so plainly and sends the buyer to Etsy
 * rather than showing a button that cannot work.
 */
export function CheckoutClient() {
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const hydrated = useHydrated();
  // The packs just paid for: the bundle itself is emptied after payment.
  const [paid, setPaid] = useState<CartItem[] | null>(null);

  // Counted once per visit to this page, whatever changes in the bundle.
  const counted = useRef(false);
  useEffect(() => {
    if (!hydrated || counted.current || items.length === 0) return;
    counted.current = true;
    trackCheckout(items);
  }, [hydrated, items]);

  if (!hydrated) {
    return <div className="py-20 text-center text-muted">Loading your order...</div>;
  }

  if (paid) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-on-primary">
          <CheckCircle2 size={30} aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-heading">Payment received, thank you!</h2>
        <p className="mt-3 text-body">
          We email your files to your PayPal address, usually within a few hours. Check the spam
          folder too. Questions? Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-lavender">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <ul className="mt-6 space-y-2 text-sm font-semibold text-heading">
          {paid.map((i) => (
            <li key={i.slug}>{i.name}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-2 text-muted">
          <ShoppingBag size={28} />
        </span>
        <h2 className="mt-5 text-xl font-extrabold text-heading">Nothing to check out</h2>
        <Link
          href="/bundles"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-ink-sm"
        >
          Build your bundle
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotalCents(items);
  const saved = cartRegularCents(items) - subtotal;

  return (
    <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_320px]">
      <div>
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-lavender hover:text-burgundy"
        >
          <ArrowLeft size={15} /> Back to your bundle
        </Link>

        <ul className="mt-5 space-y-3">
          {items.map((i) => (
            <li
              key={i.slug}
              className="flex items-center gap-4 rounded-2xl border border-subtle bg-surface/40 p-3"
            >
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={i.image}
                  alt={packThumbAlt(i.name)}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <span className="min-w-0 flex-1 line-clamp-2 text-sm font-bold text-heading">
                {i.name}
              </span>
              <span className="flex shrink-0 flex-col items-end">
                <span className="font-extrabold text-heading">
                  {formatCents(i.priceCents, i.currency)}
                </span>
                {i.regularCents > i.priceCents && (
                  <s className="text-xs text-muted">{formatCents(i.regularCents, i.currency)}</s>
                )}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-5 flex items-start gap-2 rounded-xl border border-subtle bg-surface-2 p-4 text-xs text-body">
          <Info size={15} className="mt-0.5 shrink-0 text-lavender" />
          <span>
            After payment we email your download links to your PayPal address, usually within a few
            hours. Anything missing? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-lavender">
              {CONTACT_EMAIL}
            </a>{" "}
            and we&apos;ll sort it out.
          </span>
        </p>
      </div>

      <aside className="h-fit rounded-2xl border border-subtle bg-surface/40 p-5 lg:sticky lg:top-28">
        <div className="flex items-baseline justify-between">
          <span className="font-bold text-heading">Total</span>
          <span className="text-2xl font-extrabold text-lavender">{formatCents(subtotal)}</span>
        </div>
        {saved > 0 && (
          <p className="mt-1 text-right text-sm font-semibold text-burgundy">
            You save {formatCents(saved)}
          </p>
        )}

        <div className="mt-5">
          {PAYPAL_CLIENT_ID ? (
            <SiteBuyButton
              items={items}
              onPaid={(orderId) => {
                setPaid(items);
                clear();
                // Without an id Analytics could count the sale twice or not at all.
                trackPurchase(items, orderId || `site-${Date.now()}`);
              }}
            />
          ) : (
            <div className="rounded-xl border border-subtle bg-surface-2 p-4 text-sm text-body">
              <p className="font-bold text-heading">On-site payment isn&apos;t live yet</p>
              <p className="mt-1.5 text-xs">
                Every pack is on sale now on Etsy, with the same instant download.
              </p>
              <a
                href={LINKS.etsy}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold shadow-ink-sm"
              >
                Buy on Etsy
              </a>
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Secure payment by PayPal · .WEBM + .PNG files
        </p>
      </aside>
    </div>
  );
}
