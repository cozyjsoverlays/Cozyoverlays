"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, CreditCard, Loader2 } from "lucide-react";
import { PAYPAL_CLIENT_ID } from "@/data/site";
import { formatCents } from "@/lib/money";
import type { CartItem } from "@/store/cart";

/**
 * Payment for the bundle via PayPal Smart Buttons, fully client-side
 * (static-export friendly: no server, no API routes). The PayPal JS SDK is
 * lazy-loaded only when a buyer opens the modal. Fulfillment is manual: PayPal
 * emails the shop each sale, and the packs go to the buyer's PayPal email. The
 * order therefore names every pack - it is the only place the shop can read
 * what was bought.
 */

declare global {
  interface Window {
    paypal?: {
      Buttons: (opts: Record<string, unknown>) => { render: (el: HTMLElement) => Promise<void> };
    };
  }
}

let sdkPromise: Promise<void> | null = null;

function loadPayPalSdk(): Promise<void> {
  if (window.paypal) return Promise.resolve();
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
        PAYPAL_CLIENT_ID,
      )}&currency=USD&intent=capture&disable-funding=paylater,credit`;
      s.onload = () => resolve();
      s.onerror = () => {
        sdkPromise = null;
        reject(new Error("PayPal SDK failed to load"));
      };
      document.head.appendChild(s);
    });
  }
  return sdkPromise;
}

const usd = (cents: number) => ({ currency_code: "USD", value: (cents / 100).toFixed(2) });

/** The PayPal order: one line per pack, and a total that is their exact sum. */
export function paypalOrder(items: CartItem[]) {
  const total = usd(items.reduce((sum, i) => sum + i.priceCents, 0));
  return {
    purchase_units: [
      {
        description: `CozyOverlays: ${items.map((i) => i.name).join(", ")}`.slice(0, 127),
        amount: { ...total, breakdown: { item_total: total } },
        items: items.map((i) => ({
          name: i.name.slice(0, 127),
          sku: i.slug.slice(0, 127),
          quantity: "1",
          unit_amount: usd(i.priceCents),
          category: "DIGITAL_GOODS",
        })),
      },
    ],
  };
}

interface SiteBuyButtonProps {
  items: CartItem[];
  /** Called once the money has moved, with PayPal's order id. */
  onPaid: (orderId: string) => void;
}

type Stage = "loading" | "ready" | "error";

export function SiteBuyButton({ items, onPaid }: SiteBuyButtonProps) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("loading");
  const boxRef = useRef<HTMLDivElement>(null);
  const total = formatCents(items.reduce((sum, i) => sum + i.priceCents, 0));
  const name = `${items.length} ${items.length === 1 ? "pack" : "packs"}`;
  const paid = useRef(onPaid);
  paid.current = onPaid;

  // Escape closes; lock scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Load the SDK + render PayPal buttons when the modal opens.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setStage("loading");
    loadPayPalSdk()
      .then(() => {
        if (cancelled || !boxRef.current || !window.paypal) return;
        boxRef.current.innerHTML = "";
        return window.paypal
          .Buttons({
            style: { shape: "pill", label: "pay", height: 45 },
            createOrder: (_d: unknown, actions: { order: { create: (o: unknown) => Promise<string> } }) =>
              actions.order.create(paypalOrder(items)),
            onApprove: (
              data: { orderID?: string },
              actions: { order: { capture: () => Promise<unknown> } },
            ) =>
              // Even if the buyer closed this window meanwhile: the money moved.
              actions.order.capture().then(() => paid.current(data?.orderID ?? "")),
            onError: () => {
              if (!cancelled) setStage("error");
            },
          })
          .render(boxRef.current)
          .then(() => {
            if (!cancelled) setStage("ready");
          });
      })
      .catch(() => {
        if (!cancelled) setStage("error");
      });
    return () => {
      cancelled = true;
    };
  }, [open, items]);

  if (!PAYPAL_CLIENT_ID) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-on-primary shadow-ink-sm transition-colors hover:bg-burgundy"
      >
        <CreditCard size={16} aria-hidden /> Pay with PayPal
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-paper/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Pay for ${name}`}
            onClick={() => setOpen(false)}
          >
            <div
              className="relative w-full max-w-md rounded-2xl border border-subtle bg-surface p-6 shadow-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-heading"
              >
                <X size={18} />
              </button>

              <h2 className="pr-8 text-lg font-extrabold text-heading">Your bundle: {name}</h2>
              <p className="mt-1 text-sm text-body">
                <span className="text-xl font-extrabold text-burgundy">{total}</span>. We email the files
                to your PayPal address.
              </p>

              <div className="mt-5 min-h-[52px]">
                {stage === "loading" && (
                  <p className="flex items-center justify-center gap-2 py-3 text-sm text-muted">
                    <Loader2 size={16} className="animate-spin" /> Loading
                    secure PayPal checkout…
                  </p>
                )}
                {stage === "error" && (
                  <p className="rounded-xl bg-pink/10 px-4 py-3 text-sm text-ink">
                    Couldn&apos;t load PayPal checkout. Please try again - or
                    buy the packs on Etsy instead.
                  </p>
                )}
                <div ref={boxRef} />
              </div>

              <p className="mt-3 text-center text-xs text-muted">
                Secure payment via PayPal · no account needed on this site
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
