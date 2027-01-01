"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Clock, Download, ShoppingBag, Info } from "lucide-react";
import { cartRegularCents, cartSubtotalCents, useCart, type CartItem } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { formatCents } from "@/lib/money";
import { trackCheckout, trackPurchase } from "@/lib/analytics";
import type { DeliveredPack } from "@/lib/email";
import {
  deliveryNote,
  lastOrder,
  payServer,
  rememberOrder,
  type PayResult,
  type PayServer,
} from "@/lib/pay-client";
import { packThumbAlt } from "@/lib/seo";
import { PAYPAL_CLIENT_ID, CONTACT_EMAIL, LINKS } from "@/data/site";
import { SiteBuyButton } from "@/components/commerce/SiteBuyButton";

/** Bought packs with their download buttons. */
function Downloads({ packs }: { packs: DeliveredPack[] }) {
  return (
    <>
      <ul className="mt-6 space-y-3 text-left">
        {packs.map((p) => (
          <li
            key={p.slug}
            className="flex flex-wrap items-center gap-3 rounded-2xl border border-subtle bg-surface/40 p-4"
          >
            <span className="min-w-[12rem] flex-1 text-sm font-bold text-heading">{p.name}</span>
            {p.url ? (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download ${p.name}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-on-primary shadow-ink-sm transition-colors hover:bg-burgundy"
              >
                <Download size={15} aria-hidden /> Download
              </a>
            ) : (
              <span className="text-sm text-body">By email, usually within a few hours</span>
            )}
          </li>
        ))}
      </ul>
      {packs.some((p) => p.url) && (
        <p className="mt-4 text-sm text-body">
          Download opens a Google Drive folder. Open the folders inside it one by one and press
          &ldquo;Download all&rdquo; in each, so you miss nothing.
        </p>
      )}
    </>
  );
}

/**
 * Checkout for the on-site basket.
 *
 * SiteBuyButton takes the payment. When the server handled it, the download
 * links show here at once; otherwise the shop emails the packs to the buyer's
 * PayPal address. Until PAYPAL_CLIENT_ID is set the page says so plainly and
 * sends the buyer to Etsy rather than showing a button that cannot work.
 */
export function CheckoutClient() {
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const hydrated = useHydrated();
  // The packs just paid for: the bundle itself is emptied after payment.
  const [paid, setPaid] = useState<{ items: CartItem[]; result?: PayResult } | null>(null);

  // Counted once per visit to this page, whatever changes in the bundle.
  const counted = useRef(false);
  useEffect(() => {
    if (!hydrated || counted.current || items.length === 0) return;
    counted.current = true;
    trackCheckout(items);
  }, [hydrated, items]);

  // Null while asking, and when packs are still sent by hand.
  const [server, setServer] = useState<PayServer | null>(null);
  useEffect(() => {
    payServer().then(setServer);
  }, []);

  if (!hydrated) {
    return <div className="py-20 text-center text-muted">Loading your order...</div>;
  }

  const result = paid?.result;
  if (result && result.state !== "paid") {
    const pending = result.state === "pending";
    return (
      <div className="mx-auto max-w-lg py-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-2 text-lavender">
          <Clock size={30} aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-heading">
          {pending ? "PayPal is checking your payment" : "We couldn't confirm your payment"}
        </h2>
        <p className="mt-3 text-body">
          {pending
            ? "There is nothing more to do, and please don't pay again. We email your files to your PayPal address as soon as the payment clears."
            : "Please don't pay again yet. Look at your PayPal account first: if the payment is there, write to us and we send your files."}
        </p>
        <p className="mt-3 text-body">
          Our address is{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-lavender">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-on-primary">
          <CheckCircle2 size={30} aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-heading">Payment received, thank you!</h2>
        <p className="mt-3 text-body">
          {result.emailed
            ? "Here are your files. We also emailed this list to your PayPal address."
            : "Here are your files. This page keeps the list on this device."}
        </p>
        <Downloads packs={result.packs} />
        <p className="mt-6 text-sm text-body">
          Anything missing? Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-lavender">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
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
          {paid.items.map((i) => (
            <li key={i.slug}>{i.name}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (items.length === 0) {
    const bought = lastOrder();
    if (bought.length > 0) {
      return (
        <div className="mx-auto max-w-lg py-10 text-center">
          <h2 className="text-2xl font-extrabold text-heading">Your last order</h2>
          <Downloads packs={bought} />
        </div>
      );
    }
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
  const note = deliveryNote(items, server);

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
            {note} Anything missing? Email{" "}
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
              note={note}
              onPaid={(orderId, result) => {
                setPaid({ items, result });
                // Not known to be paid: the bundle stays, and it is no sale yet.
                if (result?.state === "unknown") return;
                if (result?.state === "paid") rememberOrder(result.packs);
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
