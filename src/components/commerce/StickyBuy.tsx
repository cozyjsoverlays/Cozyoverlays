"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AddButton } from "@/components/commerce/BuyButtons";
import { SitePrice } from "@/components/commerce/SitePrice";
import { etsyImage } from "@/lib/etsy-image";
import { clsx } from "@/lib/clsx";
import type { BundlePack } from "@/store/cart";

/**
 * A small card that keeps the buy button at hand once the real one has
 * scrolled away. It leaves again at the footer, so it never covers a link there.
 */
export function StickyBuy({ pack, watch }: { pack: BundlePack; watch: string }) {
  const [passed, setPassed] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const buy = document.getElementById(watch);
    const footer = document.querySelector("footer");
    if (!buy) return;
    // The margin stretches the view downwards without end, so the button only
    // counts as gone once it is above the screen, even after a jump past it.
    const past = new IntersectionObserver(([e]) => setPassed(!e.isIntersecting), {
      rootMargin: "0px 0px 100000px 0px",
    });
    const end = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting));
    past.observe(buy);
    if (footer) end.observe(footer);
    return () => {
      past.disconnect();
      end.disconnect();
    };
  }, [watch]);

  const show = passed && !atEnd;

  return (
    <div
      // Hidden from the keyboard and screen readers too: it only repeats a button.
      className={clsx(
        "fixed inset-x-3 bottom-3 z-40 flex items-center gap-3 rounded-2xl border border-subtle bg-surface p-2.5 shadow-card transition-[transform,opacity,visibility] duration-300 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[26rem]",
        !show && "invisible translate-y-6 opacity-0",
      )}
    >
      <Image
        src={etsyImage(pack.image, "thumb")}
        alt=""
        width={56}
        height={56}
        className="h-14 w-14 shrink-0 rounded-xl object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-heading">{pack.name}</p>
        <SitePrice pack={pack} className="text-sm" />
      </div>
      <AddButton pack={pack} size="small" />
    </div>
  );
}
