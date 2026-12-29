import type { CartItem } from "@/store/cart";

/**
 * Shop events for Google Analytics, under the names its Monetization reports
 * expect. They say which packs and how much, never who: no name, no email.
 *
 * Nothing here may break a sale, so every failure is swallowed.
 */

type Gtag = (command: "event", name: string, params: Record<string, unknown>) => void;

type ShopEvent = "add_to_cart" | "begin_checkout" | "purchase";

/** The tag's own script defines `gtag` shortly after the page becomes
 *  interactive; an event sent earlier would be lost, so it waits. */
const RETRY_MS = 500;
const RETRIES = 20;

function send(name: ShopEvent, params: Record<string, unknown>, retries = RETRIES) {
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (gtag) gtag("event", name, params);
    else if (retries > 0) setTimeout(() => send(name, params, retries - 1), RETRY_MS);
  } catch {
    // Counting is never worth an error in front of a buyer.
  }
}

const dollars = (cents: number) => Number((cents / 100).toFixed(2));

function order(items: CartItem[]) {
  return {
    currency: "USD",
    value: dollars(items.reduce((sum, i) => sum + i.priceCents, 0)),
    items: items.map((i) => ({
      item_id: i.slug,
      item_name: i.name.slice(0, 100),
      price: dollars(i.priceCents),
      discount: dollars(Math.max(0, i.regularCents - i.priceCents)),
      quantity: 1,
    })),
  };
}

export const trackAddToBundle = (item: CartItem) => send("add_to_cart", order([item]));

export const trackCheckout = (items: CartItem[]) => send("begin_checkout", order(items));

/** `orderId` is PayPal's: Analytics counts one id once, however often it arrives. */
export const trackPurchase = (items: CartItem[], orderId: string) =>
  send("purchase", { transaction_id: orderId, ...order(items) });
