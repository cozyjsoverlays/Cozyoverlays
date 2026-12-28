"use client";

import { useRouter } from "next/navigation";
import { ShoppingCart, Check, Zap, ArrowUpRight } from "lucide-react";
import { useCart, type CartItem } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { clsx } from "@/lib/clsx";
import { BUY_ON_ETSY, ETSY_SHOP_URL, PAYPAL_CLIENT_ID } from "@/data/site";
import { EtsyIcon } from "@/components/icons";

interface AddToCartButtonsProps {
  item: CartItem;
  /** "card" = compact buttons for grid; "detail" = larger for product page. */
  variant?: "card" | "detail";
  /** This pack's Etsy listing URL (used when BUY_ON_ETSY is on). */
  etsyUrl?: string | null;
}

export function AddToCartButtons({
  item,
  variant = "card",
  etsyUrl,
}: AddToCartButtonsProps) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const inCart = useCart((s) => s.items.some((i) => i.slug === item.slug));
  const hydrated = useHydrated();

  const added = hydrated && inCart;

  const buyNow = () => {
    add(item);
    router.push("/checkout");
  };

  const large = variant === "detail";

  // Etsy mode: "Buy on Etsy" opens the listing. Alongside it, "Add to Cart"
  // feeds the on-site basket so a shopper can take several packs through one
  // checkout - without it the cart could never be filled, and the drawer and
  // /cart were unreachable. The basket checks out with PayPal, so it only
  // appears once PAYPAL_CLIENT_ID is set.
  if (BUY_ON_ETSY) {
    return (
      <div className={clsx("flex w-full gap-2", large ? "flex-col sm:flex-row" : "flex-col")}>
        <a
          href={etsyUrl || ETSY_SHOP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buy ${item.name} on Etsy`}
          className={clsx(
            "group inline-flex w-full flex-1 items-center justify-center gap-2 rounded-full border-3 border-ink bg-burgundy font-extrabold uppercase tracking-wider text-surface shadow-ink-sm transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-ink",
            large ? "px-6 py-3 text-sm" : "px-4 py-2.5 text-sm",
          )}
        >
          <EtsyIcon className="h-4 w-4" /> Buy on Etsy
          <ArrowUpRight size={15} />
        </a>
        {PAYPAL_CLIENT_ID && (
          <button
            type="button"
            onClick={() => add(item)}
            aria-label={`Add ${item.name} to cart`}
            className={clsx(
              "inline-flex flex-1 items-center justify-center gap-2 rounded-full border font-bold transition-all",
              large ? "px-6 py-3 text-sm" : "px-4 py-2.5 text-sm",
              added ? "bg-blue text-ink" : "bg-surface text-ink hover:bg-pink",
            )}
          >
            {added ? (
              <>
                <Check size={16} /> In Cart
              </>
            ) : (
              <>
                <ShoppingCart size={16} /> Add to Cart
              </>
            )}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={clsx("flex gap-2", large ? "flex-col sm:flex-row" : "")}>
      <button
        type="button"
        onClick={() => add(item)}
        aria-label={`Add ${item.name} to cart`}
        className={clsx(
          "group inline-flex flex-1 items-center justify-center gap-2 rounded-full border-3 border-ink font-extrabold uppercase tracking-wider shadow-ink-sm transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-ink",
          large ? "px-6 py-3 text-sm" : "px-4 py-2.5 text-sm",
          added
            ? "border-cyan/40 bg-cyan/10 text-cyan"
            : "border-lavender/30 bg-lavender/10 text-heading hover:border-lavender/60 hover:bg-lavender/20 hover:shadow-ink-sm",
        )}
      >
        {added ? (
          <>
            <Check size={16} /> In Cart
          </>
        ) : (
          <>
            <ShoppingCart size={16} /> Add to Cart
          </>
        )}
      </button>

      <button
        type="button"
        onClick={buyNow}
        aria-label={`Buy ${item.name} now`}
        className={clsx(
          "inline-flex flex-1 items-center justify-center gap-2 rounded-full border-3 border-ink bg-lavender font-extrabold uppercase tracking-wider text-surface shadow-ink-sm transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-ink",
          large ? "px-6 py-3 text-sm" : "px-4 py-2.5 text-sm",
        )}
      >
        <Zap size={16} /> Buy Now
      </button>
    </div>
  );
}
