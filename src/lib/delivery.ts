import packLinks from "@/data/pack-links.json";
import { emailBuyer, emailShop, type DeliveredPack } from "@/lib/email";
import { captureOrder, createOrder, paypalClientId, paypalReady } from "@/lib/paypal";
import { getAllProductsSync } from "@/lib/products";

/**
 * Sells packs without anyone at the shop: takes the payment and hands over the
 * download links. Three addresses, all answered by src/middleware.ts:
 *
 *   GET  /api/pay/          is it switched on, PayPal's public id, and which
 *                           packs have no link yet
 *   POST /api/pay/create/   { slugs, total } -> a PayPal order at this site's prices
 *   POST /api/pay/capture/  { token } -> takes the money, gives the links
 *
 * Until PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET are set on the host and
 * PayPal takes them, the first one answers with an error and the checkout page
 * works without a server.
 *
 * There is no database. What was ordered travels with the buyer in a token
 * signed here, so changing it makes it worthless.
 */

const MAX_REQUEST = 20_000;
const MAX_PACKS = 60;

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const bytes = (base64: string) => Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));

/** Slug -> download link. The repository is public, so the file is encrypted
 *  (scripts/pack-links.mjs) and only the host has the key. */
export async function readLinks(): Promise<Record<string, string>> {
  const hex = process.env.PACK_LINKS_KEY?.trim() ?? "";
  if (!packLinks.data || !hex) return {};
  try {
    const raw = Uint8Array.from(hex.match(/../g) ?? [], (h) => parseInt(h, 16));
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    const text = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: bytes(packLinks.iv) },
      key,
      bytes(packLinks.data),
    );
    return JSON.parse(new TextDecoder().decode(text));
  } catch (error) {
    // The sale goes on: the shop is told to send these packs by hand.
    console.error("Download links cannot be read. Is PACK_LINKS_KEY right?", error);
    return {};
  }
}

interface Ticket {
  id: string;
  slugs: string[];
  cents: number;
  /** The PayPal account the money must reach. */
  payee?: string;
}

const signingKey = () =>
  crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(process.env.PAYPAL_CLIENT_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );

async function seal(ticket: Ticket): Promise<string> {
  const text = JSON.stringify(ticket);
  const mark = await crypto.subtle.sign("HMAC", await signingKey(), new TextEncoder().encode(text));
  return `${btoa(text)}.${btoa(String.fromCharCode(...new Uint8Array(mark)))}`;
}

async function open(token: unknown): Promise<Ticket | null> {
  try {
    const [text, mark] = String(token).split(".");
    const good = await crypto.subtle.verify("HMAC", await signingKey(), bytes(mark), bytes(text));
    return good ? JSON.parse(atob(text)) : null;
  } catch {
    return null;
  }
}

async function create(body: { slugs?: unknown; total?: unknown }): Promise<Response> {
  const slugs = Array.isArray(body.slugs) ? [...new Set(body.slugs.map(String))] : [];
  if (!slugs.length || slugs.length > MAX_PACKS) return json({ error: "No packs" }, 400);

  const found = getAllProductsSync().filter((p) => p.onSite && slugs.includes(p.slug));
  const cents = found.reduce((sum, p) => sum + p.sitePriceCents, 0);
  // A bundle can wait in the browser for weeks. The buyer pays the total they
  // saw or sees the new one first, without the packs only Etsy sells.
  if (found.length !== slugs.length || cents !== body.total) {
    const packs = found.map(({ slug, sitePriceCents, regularCents }) => ({
      slug,
      sitePriceCents,
      regularCents,
    }));
    return json({ error: "Prices changed", packs }, 409);
  }

  const order = await createOrder(
    found.map((p) => ({ slug: p.slug, name: p.name, cents: p.sitePriceCents })),
  );
  const token = await seal({ ...order, slugs: found.map((p) => p.slug), cents });
  return json({ id: order.id, token });
}

async function capture(body: { token?: unknown }): Promise<Response> {
  const ticket = await open(body.token);
  if (!ticket) return json({ error: "Not an order of this shop" }, 400);

  const payment = await captureOrder(ticket.id);
  if (payment.state === "declined") return json({ state: "declined" });

  const products = getAllProductsSync();
  const names = ticket.slugs.map((s) => products.find((p) => p.slug === s)?.name ?? s);
  const buyer = payment.email ?? "see the PayPal email";

  if (payment.state === "pending") {
    await emailShop("Wait for the money, then send these packs", ticket.id, buyer, names);
    return json({ state: "pending" });
  }

  // The order can still be edited from the browser until it is paid, so what
  // counts is what arrived, and where.
  const wrongPayee = ticket.payee && payment.payee && ticket.payee !== payment.payee;
  if (payment.cents !== ticket.cents || wrongPayee) {
    console.error(`Order ${ticket.id}: expected ${ticket.cents} cents, got ${payment.cents}`);
    await emailShop("The payment is not what was ordered. Check it first", ticket.id, buyer, names);
    return json({ state: "pending" });
  }

  const links = await readLinks();
  const packs: DeliveredPack[] = ticket.slugs.map((slug, i) => ({
    slug,
    name: names[i],
    url: links[slug] ?? null,
  }));
  const byHand = packs.filter((p) => !p.url).map((p) => p.name);
  const [emailed] = await Promise.all([
    payment.email ? emailBuyer(payment.email, ticket.id, packs) : false,
    byHand.length > 0 && emailShop("Send these packs by hand", ticket.id, buyer, byHand),
  ]);
  return json({ state: "paid", packs, emailed });
}

/** What the checkout page needs to know before it promises anything. */
async function about(clientId: string): Promise<Response> {
  // With keys PayPal refuses, the page sells the way it does without a server.
  if (!(await paypalReady())) return json({ error: "PayPal does not accept the keys" }, 503);
  const links = await readLinks();
  const byHand = getAllProductsSync()
    .filter((p) => !links[p.slug])
    .map((p) => p.slug);
  return json({ clientId, byHand });
}

export async function handlePay(request: Request): Promise<Response> {
  const action = new URL(request.url).pathname.split("/")[3] ?? "";
  const clientId = paypalClientId();
  if (!clientId) return json({ error: "Not switched on" }, 404);
  if (!action && request.method === "GET") return about(clientId);
  if (request.method !== "POST") return json({ error: "Wrong method" }, 405);

  const text = await request.text();
  if (text.length > MAX_REQUEST) return json({ error: "Request too large" }, 413);
  try {
    const body = JSON.parse(text) ?? {};
    if (action === "create") return await create(body);
    if (action === "capture") return await capture(body);
    return json({ error: "Unknown address" }, 404);
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: "Not valid JSON" }, 400);
    console.error(`Payment step "${action}" failed:`, error);
    return json({ error: "PayPal could not be reached" }, 502);
  }
}
