import type { DeliveredPack } from "@/lib/email";
import type { CartItem } from "@/store/cart";

/**
 * The browser's side of src/lib/delivery.ts. Every step may find no server
 * behind it; the caller then sells the way it did before there was one.
 */

const post = (step: "create" | "capture", body: object) =>
  fetch(`/api/pay/${step}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

/** PayPal's public id for automatic orders, or null when it is not switched on. */
export async function payServer(): Promise<string | null> {
  try {
    const res = await fetch("/api/pay/", { signal: AbortSignal.timeout(5_000) });
    return res.ok ? ((await res.json()).clientId ?? null) : null;
  } catch {
    return null;
  }
}

export interface PayOrder {
  id: string;
  token: string;
}

export type Repriced = { slug: string; sitePriceCents: number; regularCents: number }[];

/** The order, today's prices if the buyer saw older ones, or null when the
 *  server cannot make one. */
export async function createPayOrder(
  items: CartItem[],
): Promise<PayOrder | { repriced: Repriced } | null> {
  try {
    const res = await post("create", {
      slugs: items.map((i) => i.slug),
      total: items.reduce((sum, i) => sum + i.priceCents, 0),
    });
    if (res.status === 409) return { repriced: (await res.json()).packs };
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export type PayResult =
  | { state: "paid"; packs: DeliveredPack[]; emailed: boolean }
  | { state: "pending" }
  | { state: "declined" }
  /** No answer: the money may or may not have moved. */
  | { state: "unknown" };

/** Asking again is safe: the server takes the money once. */
export async function capturePayOrder(token: string): Promise<PayResult> {
  for (const wait of [0, 1_500, 4_000]) {
    await new Promise((resolve) => setTimeout(resolve, wait));
    try {
      const res = await post("capture", { token });
      if (res.ok) return await res.json();
    } catch {
      // Lost connection: ask again.
    }
  }
  return { state: "unknown" };
}

const LAST_ORDER = "cozy-last-order";

/** Kept on the buyer's own device, so closing the page loses no link. */
export function rememberOrder(packs: DeliveredPack[]) {
  try {
    localStorage.setItem(LAST_ORDER, JSON.stringify(packs));
  } catch {
    // Private mode: the email still has the links.
  }
}

export function lastOrder(): DeliveredPack[] {
  try {
    const packs = JSON.parse(localStorage.getItem(LAST_ORDER) ?? "[]");
    return Array.isArray(packs) ? packs : [];
  } catch {
    return [];
  }
}
