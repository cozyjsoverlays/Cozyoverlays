import { SITE_SALE_PERCENT } from "@/data/site";

/**
 * What a pack costs when it is bought on this site with PayPal.
 *
 * The site sale comes off the regular price, not off an Etsy sale price, so
 * the two never add up. Where the pack is already cheaper than that, the
 * cheaper price stays. `noSale` is for custom work, which is made to order,
 * and for prices that may already be reduced.
 */
export function sitePrice(pack: {
  priceCents: number;
  compareAtCents: number | null;
  noSale: boolean;
}) {
  const regularCents = Math.max(pack.priceCents, pack.compareAtCents ?? 0);
  const sale = Math.round((regularCents * (100 - SITE_SALE_PERCENT)) / 100);
  return {
    regularCents,
    sitePriceCents: pack.noSale ? pack.priceCents : Math.min(pack.priceCents, sale),
  };
}

/** Percent off, or null at full price. */
export function percentOff(p: { sitePriceCents: number; regularCents: number }): number | null {
  if (p.sitePriceCents >= p.regularCents) return null;
  return Math.round(100 - (p.sitePriceCents / p.regularCents) * 100);
}
