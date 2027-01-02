import { CONTACT_EMAIL, SITE } from "@/data/site";
import { fetchOutside } from "@/lib/fetch-outside";

/** The shop's emails, sent through Resend with plain fetch. */

export interface DeliveredPack {
  slug: string;
  name: string;
  /** Null when the shop has to send this pack by hand. */
  url: string | null;
}

const escape = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  );

const BUTTON =
  "display:inline-block;margin-top:8px;padding:10px 18px;border-radius:99px;background:#1a1230;color:#ffffff;text-decoration:none;font-weight:bold";

const page = (title: string, body: string) =>
  `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#33283f;line-height:1.5">
<h1 style="font-size:22px;color:#1a1230">${title}</h1>
${body}
</div>`;

/** True when Resend took the email. A failure never stops a sale. `key` keeps
 *  a repeated request from sending the same email again. */
async function send(to: string, subject: string, html: string, key: string): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) return false;
  try {
    const res = await fetchOutside(`${process.env.RESEND_API || "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "CozyOverlays <orders@cozyoverlays.com>",
        to,
        reply_to: CONTACT_EMAIL,
        subject,
        html,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) console.error(`Email for ${key} refused: ${res.status} ${await res.text()}`);
    return res.ok;
  } catch (error) {
    console.error(`Email for ${key} failed:`, error);
    return false;
  }
}

export function emailBuyer(to: string, orderId: string, packs: DeliveredPack[]) {
  const rows = packs.map(({ name, url }) => {
    const action = url
      ? `<a href="${escape(url)}" style="${BUTTON}">Download the files</a>`
      : `We send this one ourselves, usually within a few hours.`;
    return `<p style="border-top:1px solid #e6e0ee;padding-top:16px"><strong>${escape(name)}</strong><br>${action}</p>`;
  });
  return send(
    to,
    "Your CozyOverlays files",
    page(
      "Thank you for your order!",
      `<p>Each button opens a Google Drive folder. Open the folders inside it one by one and press “Download all” in each, so you miss nothing.</p>
${rows.join("\n")}
<p style="border-top:1px solid #e6e0ee;padding-top:16px;font-size:13px;color:#6b6480">Anything missing? Reply to this email. Order ${escape(orderId)}, ${SITE.url.replace("https://", "")}</p>`,
    ),
    `buyer-${orderId}`,
  );
}

/** The free pack someone asked for. The same address gets it once a day at most:
 *  Resend drops a repeated key for 24 hours. */
export async function emailFreePack(to: string, url: string) {
  const mark = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(to));
  const id = [...new Uint8Array(mark)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return send(
    to,
    "Your free Cozy Starter Pack",
    page(
      "Here is your free pack!",
      `<p>Four screens (Starting Soon, Be Right Back, Ending and Offline), 28 panels and the wallpaper behind them, ready for OBS and Streamlabs.</p>
<p><a href="${escape(url)}" style="${BUTTON}">Get the free pack</a></p>
<p>The button opens a Google Drive folder. Open the folders inside it one by one and press “Download all” in each.</p>
<p style="border-top:1px solid #e6e0ee;padding-top:16px">Want alerts and animated scenes too? <a href="${SITE.url}/shop/" style="color:#1a1230">See all the packs</a>.</p>
<p style="font-size:13px;color:#6b6480">You get this email because this address asked for the free pack on ${SITE.url.replace("https://", "")}. Was it not you? Then ignore it. Questions? Reply to this email.</p>`,
    ),
    `free-${id}`,
  );
}

/** Tells the shop that a buyer is waiting for something it must do itself. */
export function emailShop(reason: string, orderId: string, buyer: string, names: string[]) {
  return send(
    CONTACT_EMAIL,
    `To do: order ${orderId}`,
    page(
      escape(reason),
      `<p>Buyer: ${escape(buyer)}<br>PayPal order: ${escape(orderId)}</p>
<ul>${names.map((n) => `<li>${escape(n)}</li>`).join("")}</ul>`,
    ),
    `shop-${orderId}`,
  );
}
