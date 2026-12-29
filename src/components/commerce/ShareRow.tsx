"use client";

import { useState } from "react";
import { Check, CircleHelp, Facebook, Link2, Mail } from "lucide-react";
import { PinterestIcon, XIcon } from "@/components/icons";
import { LINKS, SITE } from "@/data/site";

/** Share links for a pack, and a way to ask about it. */
export function ShareRow({ slug, name, image }: { slug: string; name: string; image: string }) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE.url}/shop/${slug}/`;
  const enc = encodeURIComponent;
  const icon =
    "inline-flex h-10 w-10 items-center justify-center rounded-full text-heading transition-colors hover:bg-surface-2 hover:text-lavender";

  const targets = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      icon: <Facebook size={17} fill="currentColor" strokeWidth={0} aria-hidden />,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${enc(name)}&url=${enc(url)}`,
      icon: <XIcon className="h-[15px] w-[15px]" />,
    },
    {
      label: "Pinterest",
      href: `https://pinterest.com/pin/create/button/?url=${enc(url)}&media=${enc(image)}&description=${enc(name)}`,
      icon: <PinterestIcon className="h-[18px] w-[18px]" />,
    },
    {
      label: "email",
      href: `mailto:?subject=${enc(name)}&body=${enc(url)}`,
      icon: <Mail size={17} aria-hidden />,
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <div className="flex items-center">
        <span className="mr-1.5 text-sm font-semibold text-heading">Share:</span>
        {targets.map((t) => (
          <a
            key={t.label}
            href={t.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share ${name} by ${t.label}`}
            title={t.label}
            className={icon}
          >
            {t.icon}
          </a>
        ))}
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(url).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
          aria-label={`Copy the link to ${name}`}
          title="Copy link"
          className={icon}
        >
          {copied ? <Check size={17} aria-hidden /> : <Link2 size={17} aria-hidden />}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Link copied" : ""}
        </span>
      </div>
      <a
        href={LINKS.email}
        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-heading hover:text-lavender"
      >
        <CircleHelp size={17} aria-hidden />
        <span className="underline underline-offset-4">Need help?</span>
      </a>
    </div>
  );
}
