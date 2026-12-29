import { formatCents } from "@/lib/money";
import { clsx } from "@/lib/clsx";

interface SitePriceProps {
  pack: { sitePriceCents: number; regularCents: number; currency: string };
  className?: string;
}

/** The price on this site, with the regular price crossed out beside it. */
export function SitePrice({ pack, className }: SitePriceProps) {
  const sale = pack.sitePriceCents < pack.regularCents;
  return (
    <span className={clsx("inline-flex flex-wrap items-baseline gap-x-2", className)}>
      <span className="font-extrabold text-burgundy">
        {formatCents(pack.sitePriceCents, pack.currency)}
      </span>
      {sale && (
        <s className="text-[0.62em] font-semibold text-muted">
          <span className="sr-only">Regular price </span>
          {formatCents(pack.regularCents, pack.currency)}
        </s>
      )}
    </span>
  );
}
