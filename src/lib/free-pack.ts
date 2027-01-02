import { readLinks } from "@/lib/delivery";
import { emailFreePack } from "@/lib/email";

/**
 * POST /api/free/ { email } -> emails the free Cozy Starter Pack.
 *
 * When the email cannot go out, the answer carries the link instead and the
 * page shows it, so nobody waits for an email that will not come. The
 * newsletter list is separate: the form signs people up at Kit itself.
 */

const DAY = 86_400_000;
/** Resend's free plan has a daily limit, and emails to buyers come first. */
const EMAILS_A_DAY = 40;
const EMAILS_A_VISITOR = 3;

// Kept in memory only: a restart forgets it, which is fine for a brake.
let today = 0;
let sentToday = 0;
const visitors = new Map<string, number>();

function mayEmail(visitor: string): boolean {
  const day = Math.floor(Date.now() / DAY);
  if (day !== today) {
    today = day;
    sentToday = 0;
    visitors.clear();
  }
  const before = visitors.get(visitor) ?? 0;
  if (before >= EMAILS_A_VISITOR || sentToday >= EMAILS_A_DAY) return false;
  visitors.set(visitor, before + 1);
  sentToday++;
  return true;
}

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function handleFreePack(request: Request): Promise<Response> {
  if (request.method !== "POST") return json({ error: "Wrong method" }, 405);
  // Another website cannot send this type from its visitors' browsers.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return json({ error: "Not JSON" }, 415);
  }

  const text = await request.text();
  if (text.length > 1_000) return json({ error: "Request too large" }, 413);
  let email = "";
  try {
    email = String(JSON.parse(text)?.email ?? "").trim().toLowerCase();
  } catch {
    return json({ error: "Not valid JSON" }, 400);
  }
  // One address only: a comma or a bracket would let in more.
  if (email.length > 254 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) {
    return json({ error: "Not an email address" }, 400);
  }

  const url = (await readLinks())["free-pack"];
  if (!url) return json({ error: "The free pack is not set up" }, 503);

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const sent = mayEmail(visitor) && (await emailFreePack(email, url));
  return json(sent ? { sent } : { sent, url });
}
