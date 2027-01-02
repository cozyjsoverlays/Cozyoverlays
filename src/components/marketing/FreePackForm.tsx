"use client";

import { useState } from "react";
import { CheckCircle2, Download, Loader2, Mail } from "lucide-react";
import { CONTACT_EMAIL, NEWSLETTER_FORM_ACTION } from "@/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Adds the address to the newsletter list. Kit does not say whether it worked,
 *  and the pack does not wait for it. */
function joinList(email: string) {
  if (!NEWSLETTER_FORM_ACTION) return;
  fetch(NEWSLETTER_FORM_ACTION, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ email_address: email, email }),
  }).catch(() => {});
}

/** Asks for an email address and sends the free Cozy Starter Pack to it. */
export function FreePackForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "invalid" | "failed">("idle");
  /** The pack itself, when the email could not go out. */
  const [link, setLink] = useState("");

  async function submit() {
    if (status === "submitting") return;
    const address = email.trim();
    if (!EMAIL_RE.test(address)) {
      setStatus("invalid");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/free/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: address }),
      });
      if (res.status === 400) {
        setStatus("invalid");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const answer = await res.json();
      joinList(address);
      setLink(answer.sent ? "" : answer.url);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-subtle bg-surface/60 p-6 text-center"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-warm/15 text-ink">
          <CheckCircle2 size={24} />
        </span>
        <h2 className="mt-3 text-xl font-extrabold text-heading">
          {link ? "Your pack is ready ♡" : "Check your inbox ♡"}
        </h2>
        <p className="mt-2 text-sm text-body">
          {link
            ? "Our email is taking a break, so here are your files. Open the folders one by one and press “Download all” in each."
            : "Your Cozy Starter Pack is on its way. If it's hiding, peek in promotions or spam."}
        </p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-on-primary shadow-ink-sm transition-transform hover:-translate-y-0.5"
          >
            <Download size={16} /> Get the free pack
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "invalid" || status === "failed") setStatus("idle");
          }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="you@email.com"
          aria-label="Email address"
          className="flex-1 rounded-full border border-subtle bg-surface/50 px-5 py-3.5 text-sm text-heading placeholder:text-muted focus:border-lavender/60 focus:outline-none focus:ring-2 focus:ring-lavender/20"
        />
        <button
          type="button"
          onClick={submit}
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-on-primary shadow-ink-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Mail size={16} />
          )}
          {status === "submitting" ? "Sending…" : "Send me the pack"}
        </button>
      </div>
      {(status === "invalid" || status === "failed") && (
        <p role="alert" className="text-sm font-semibold text-burgundy">
          {status === "invalid"
            ? "That email doesn't look right - mind checking it?"
            : `That didn't work. Try again, or write to ${CONTACT_EMAIL} and we send it.`}
        </p>
      )}
      <p className="text-xs text-muted">
        Instant download · no spam, just cozy drops · unsubscribe anytime
      </p>
    </div>
  );
}
