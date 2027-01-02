import { fetchOutside } from "@/lib/fetch-outside";

/**
 * PayPal's Orders API, called from the server with plain fetch. It runs inside
 * the middleware, so nothing here may need Node itself.
 *
 * The keys are read on every call, never at build time, and the secret never
 * reaches the browser.
 */

const api = () => process.env.PAYPAL_API || "https://api-m.paypal.com";

const dollars = (cents: number) => ({ currency_code: "USD", value: (cents / 100).toFixed(2) });

/** The shop's keys, or null while they are not set. Pasting easily adds a space. */
function paypalKeys(): { id: string; secret: string } | null {
  const id = process.env.PAYPAL_CLIENT_ID?.trim();
  const secret = process.env.PAYPAL_CLIENT_SECRET?.trim();
  return id && secret ? { id, secret } : null;
}

/** The public id for PayPal's buttons, or null while the shop's keys are not set. */
export const paypalClientId = (): string | null => paypalKeys()?.id ?? null;

/** The part of PayPal's order this site reads. */
interface Order {
  id: string;
  payer?: { email_address?: string };
  purchase_units?: {
    payee?: { merchant_id?: string };
    payments?: {
      captures?: { status?: string; amount?: { currency_code?: string; value?: string } }[];
    };
  }[];
}

/** An answer from PayPal that is not the one asked for. */
class PayPalError extends Error {
  constructor(
    readonly issue: string,
    status: number,
  ) {
    super(`PayPal answered ${status} ${issue}`);
  }
}

async function send(path: string, init: RequestInit): Promise<unknown> {
  const res = await fetchOutside(api() + path, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new PayPalError(body?.details?.[0]?.issue ?? body?.error ?? "", res.status);
  return body;
}

async function signIn(): Promise<string> {
  const keys = paypalKeys();
  const { access_token } = (await send("/v1/oauth2/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${keys?.id}:${keys?.secret}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  })) as { access_token: string };
  return access_token;
}

/** Does PayPal take the shop's keys right now? */
export async function paypalReady(): Promise<boolean> {
  try {
    return Boolean(await signIn());
  } catch (error) {
    console.error("PayPal does not accept the keys:", error);
    return false;
  }
}

async function call(method: "GET" | "POST", path: string, body?: object): Promise<Order> {
  const access_token = await signIn();

  return (await send(`/v2/checkout/orders${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${access_token}`,
      "Content-Type": "application/json",
      // The whole order, not only its id and status.
      Prefer: "return=representation",
    },
    body: body && JSON.stringify(body),
  })) as Order;
}

export interface OrderLine {
  slug: string;
  name: string;
  cents: number;
}

const payee = (order: Order) => order.purchase_units?.[0]?.payee?.merchant_id;

export async function createOrder(lines: OrderLine[]): Promise<{ id: string; payee?: string }> {
  const total = dollars(lines.reduce((sum, l) => sum + l.cents, 0));
  const order = await call("POST", "", {
    intent: "CAPTURE",
    application_context: {
      shipping_preference: "NO_SHIPPING",
      user_action: "PAY_NOW",
      // No bank payments that take days: the files go out the moment it is paid.
      payment_method: { payee_preferred: "IMMEDIATE_PAYMENT_REQUIRED" },
    },
    purchase_units: [
      {
        description: `CozyOverlays: ${lines.map((l) => l.name).join(", ")}`.slice(0, 127),
        amount: { ...total, breakdown: { item_total: total } },
        items: lines.map((l) => ({
          name: l.name.slice(0, 127),
          sku: l.slug,
          quantity: "1",
          unit_amount: dollars(l.cents),
          category: "DIGITAL_GOODS",
        })),
      },
    ],
  });
  return { id: order.id, payee: payee(order) };
}

export interface Payment {
  /** "pending": the buyer paid, but PayPal still holds or checks the money. */
  state: "paid" | "pending" | "declined";
  /** What really arrived, in US cents. 0 in any other currency. */
  cents: number;
  email?: string;
  payee?: string;
}

/** Takes the money for an order the buyer approved. Asking twice is safe:
 *  PayPal takes it once, and the second time only says how it went. */
export async function captureOrder(id: string): Promise<Payment> {
  const path = `/${encodeURIComponent(id)}`;
  let order: Order;
  try {
    order = await call("POST", `${path}/capture`);
  } catch (error) {
    const issue = error instanceof PayPalError ? error.issue : "";
    if (issue === "INSTRUMENT_DECLINED") return { state: "declined", cents: 0 };
    if (issue !== "ORDER_ALREADY_CAPTURED") throw error;
    order = await call("GET", path);
  }

  const capture = order.purchase_units?.[0]?.payments?.captures?.[0];
  const { status, amount } = capture ?? {};
  return {
    state:
      status === "COMPLETED"
        ? "paid"
        : status === "DECLINED" || status === "FAILED"
          ? "declined"
          : "pending",
    cents: amount?.currency_code === "USD" ? Math.round(Number(amount.value) * 100) : 0,
    email: order.payer?.email_address,
    payee: payee(order),
  };
}
