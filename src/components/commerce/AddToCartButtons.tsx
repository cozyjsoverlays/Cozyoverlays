"use client";

import { ArrowUpRight, Check, Plus } from "lucide-react";
import { cartItem, useCart, type BundlePack } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { clsx } from "@/lib/clsx";
import { trackAddToBundle } from "@/lib/analytics";
import { ETSY_SHOP_URL, PAYPAL_CLIENT_ID } from "@/data/site";
import { EtsyIcon } from "@/components/icons";

interface AddToCartButtonsProps {
  pack: BundlePack & { etsyUrl: string | null };
  /** "card": stacked in a grid card. "detail": side by side on a pack page.
   *  "compact": the bundle button with a round Etsy button beside it, or under
   *  it on a phone, where two cards share the width. */
  variant?: "card" | "detail" | "compact";
}

/**
 * Buying here comes first: "Add to bundle" fills the basket that is paid with
 * PayPal at the site price. Etsy stays one click away. Without a PayPal id
 * there is nothing to pay with, so only the Etsy button shows.
 */
export function AddToCartButtons({ pack, variant = "card" }: AddToCartButtonsProps) {
  const add = useCart((s) => s.add);
  const remove = useCart((s) => s.remove);
  const openCart = useCart((s) => s.openCart);
  const onPage = useCart((s) => s.onPage);
  const inBundle = useCart((s) => s.items.some((i) => i.slug === pack.slug));
  const hydrated = useHydrated();

  const added = hydrated && inBundle;
  const compact = variant === "compact";
  const size = compact
    ? "min-h-11 px-3 text-[13px] sm:text-sm"
    : variant === "detail"
      ? "px-6 py-3.5 text-sm"
      : "px-4 py-3 text-sm";

  return (
    <div
      className={clsx(
        "flex w-full gap-2",
        variant === "card" && "flex-col",
        variant !== "card" && "flex-col sm:flex-row",
      )}
    >
      {PAYPAL_CLIENT_ID && (
        <button
          type="button"
          onClick={() => {
            if (!added) {
              const item = cartItem(pack);
              add(item);
              trackAddToBundle(item);
            } else if (onPage) remove(pack.slug);
            else openCart();
          }}
          aria-label={
            !added
              ? `Add to bundle: ${pack.name}`
              : onPage
                ? `In your bundle: ${pack.name}. Click to remove`
                : `In your bundle: ${pack.name}. Open the bundle`
          }
          className={clsx(
            "inline-flex items-center sm:flex-1 justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-colors",
            size,
            added
              ? "border border-lavender bg-surface text-lavender"
              : "bg-primary text-on-primary shadow-ink-sm hover:bg-burgundy",
          )}
        >
          {added ? <Check size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
          {added ? "In your bundle" : "Add to bundle"}
        </button>
      )}
      <a
        href={pack.etsyUrl || ETSY_SHOP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buy ${pack.name} on Etsy`}
        title={compact ? "Buy on Etsy" : undefined}
        className={clsx(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-subtle bg-surface font-bold text-heading transition-colors hover:border-lavender",
          compact
            ? "h-11 text-[13px] sm:w-11 sm:shrink-0"
            : clsx("sm:flex-1", size),
        )}
      >
        <EtsyIcon className="h-4 w-4" />
        {compact ? (
          <span className="sm:hidden">Buy on Etsy</span>
        ) : (
          <>
            Buy on Etsy <ArrowUpRight size={15} aria-hidden />
          </>
        )}
      </a>
    </div>
  );
}
