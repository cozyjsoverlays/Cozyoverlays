"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { cartItem, useCart, type BundlePack } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { clsx } from "@/lib/clsx";
import { trackAddToBundle } from "@/lib/analytics";
import { formatCents } from "@/lib/money";
import { ETSY_SHOP_URL, PAYPAL_CLIENT_ID } from "@/data/site";
import { EtsyIcon } from "@/components/icons";

/**
 * Buying here comes first: "Add to bundle" fills the basket that is paid with
 * PayPal at the site price. Etsy stays one click away. Without a PayPal id
 * there is nothing to pay with, so only the Etsy link shows.
 */
type BuyPack = BundlePack & { etsyUrl: string | null };

function useBundled(slug: string): boolean {
  const inBundle = useCart((s) => s.items.some((i) => i.slug === slug));
  // The bundle lives in the browser, so the server never knows about it.
  return useHydrated() && inBundle;
}

interface AddButtonProps {
  pack: BundlePack;
  /** "small": beside another pack. "tile": in a card. "big": a pack's own button. */
  size: "small" | "tile" | "big";
  /** Called as the bundle opens, so a popup can get out of its way. */
  onAdd?: () => void;
  className?: string;
}

export function AddButton({ pack, size, onAdd, className }: AddButtonProps) {
  const add = useCart((s) => s.add);
  const remove = useCart((s) => s.remove);
  const openCart = useCart((s) => s.openCart);
  const onPage = useCart((s) => s.onPage);
  const added = useBundled(pack.slug);
  if (!PAYPAL_CLIENT_ID) return null;

  return (
    <button
      type="button"
      onClick={() => {
        if (added && onPage) {
          remove(pack.slug);
          return;
        }
        onAdd?.();
        if (added) {
          openCart();
          return;
        }
        const item = cartItem(pack);
        add(item);
        trackAddToBundle(item);
      }}
      aria-label={
        !added
          ? `Add to bundle: ${pack.name}`
          : onPage
            ? `In your bundle: ${pack.name}. Click to remove`
            : `In your bundle: ${pack.name}. Open the bundle`
      }
      className={clsx(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-colors",
        size === "small" && "min-h-10 shrink-0 px-4 text-sm",
        size === "tile" && "min-h-11 px-3 text-[13px] sm:text-sm",
        size === "big" && "min-h-[3.25rem] w-full px-6 text-base",
        added
          ? "border border-lavender bg-surface text-lavender"
          : size === "tile"
            ? "bg-primary text-on-primary hover:bg-burgundy"
            : "bg-heading text-paper hover:bg-lavender",
        className,
      )}
    >
      {added ? <Check size={16} aria-hidden /> : size !== "big" && <Plus size={16} aria-hidden />}
      {size === "small" ? (added ? "Added" : "Add") : added ? "In your bundle" : "Add to bundle"}
      {size === "big" && !added && (
        <span className="font-semibold opacity-80">
          · {formatCents(pack.sitePriceCents, pack.currency)}
        </span>
      )}
    </button>
  );
}

/** The buttons under a pack on its page and in the quick view. */
export function BuyButtons({ pack, onLeave }: { pack: BuyPack; onLeave?: () => void }) {
  const router = useRouter();
  const add = useCart((s) => s.add);
  const closeCart = useCart((s) => s.closeCart);
  const added = useBundled(pack.slug);

  return (
    <div className="flex flex-col gap-3">
      <AddButton pack={pack} size="big" onAdd={onLeave} />
      {PAYPAL_CLIENT_ID && (
        <button
          type="button"
          onClick={() => {
            if (!added) {
              const item = cartItem(pack);
              add(item);
              trackAddToBundle(item);
            }
            closeCart();
            onLeave?.();
            router.push("/checkout");
          }}
          className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-primary px-6 text-base font-bold text-on-primary transition-colors hover:bg-burgundy"
        >
          Buy now with PayPal
        </button>
      )}
      <EtsyLink pack={pack} className="mx-auto min-h-11 px-3 text-sm underline underline-offset-4 hover:text-lavender">
        Or buy it on Etsy <ArrowUpRight size={15} aria-hidden />
      </EtsyLink>
    </div>
  );
}

/** Two buttons in one line, for the cards of the bundle page. */
export function TileButtons({ pack }: { pack: BuyPack }) {
  return (
    <div className="flex w-full flex-col gap-2 sm:flex-row">
      <AddButton pack={pack} size="tile" className="sm:flex-1" />
      <EtsyLink
        pack={pack}
        className="h-11 rounded-full border border-subtle bg-surface text-[13px] hover:border-lavender sm:w-11 sm:shrink-0"
      >
        <EtsyIcon className="h-4 w-4" />
        <span className="sm:hidden">Buy on Etsy</span>
      </EtsyLink>
    </div>
  );
}

function EtsyLink({
  pack,
  className,
  children,
}: {
  pack: BuyPack;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={pack.etsyUrl || ETSY_SHOP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buy ${pack.name} on Etsy`}
      title="Buy on Etsy"
      className={clsx(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-bold text-heading transition-colors",
        className,
      )}
    >
      {children}
    </a>
  );
}
