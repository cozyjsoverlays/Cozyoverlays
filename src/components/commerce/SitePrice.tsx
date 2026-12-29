import { formatCents } from "@/lib/money";
import { clsx } from "@/lib/clsx";

interface SitePriceProps {
  pack: { sitePriceCents: number; regularCents: number; currency: string };
  /** The regular price under the price instead of beside it, on the right from
   *  the `sm` width up. */
  stacked?: boolean;
  className?: string;
}

/** The price on this site, with the regular price crossed out. */
export function SitePrice({ pack, stacked = false, className }: SitePriceProps) {
  const sale = pack.sitePriceCents < pack.regularCents;
  return (
    <span
      className={clsx(
        "inline-flex flex-wrap items-baseline gap-x-2",
        stacked && "shrink-0 sm:flex-col sm:items-end",
        className,
      )}
    >
      <span className="font-extrabold text-burgundy">
        {formatCents(pack.sitePriceCents, pack.currency)}
      </span>
      {sale && (
        <s className="text-[0.72em] font-semibold text-muted">
          <span className="sr-only">Regular price </span>
          {formatCents(pack.regularCents, pack.currency)}
        </s>
      )}
    </span>
  );
}
