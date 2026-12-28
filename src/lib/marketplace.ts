import { COLLECTIONS, packsInCollection } from "@/data/collections";
import { getCatalogPacks, type ProductDTO } from "@/lib/products";
import { packNoun, type PackType } from "@/lib/seo";

/**
 * Marketplace facets.
 *
 * Everything a shopper filters on is computed once at build time and shipped
 * with the product list, so the browser never re-runs the collection regexes
 * over 200+ packs on every keystroke. The site is a static export, so this all
 * happens during `next build`.
 */

export const PACK_TYPES: Array<{ id: PackType; label: string }> = [
  { id: "overlay", label: "Overlay packs" },
  { id: "emotes", label: "Emotes" },
  { id: "badges", label: "Badges & icons" },
  { id: "panels", label: "Panels" },
];

export interface MarketItem extends ProductDTO {
  /** What the pack is, for the type filter. */
  type: PackType;
  /** Slugs of every collection it belongs to, for the theme filter. */
  themes: string[];
  /** Lowercased haystack searched by the search box. */
  haystack: string;
}

export interface MarketFacet {
  id: string;
  label: string;
  count: number;
}

export interface MarketData {
  items: MarketItem[];
  types: MarketFacet[];
  themes: MarketFacet[];
  /** Whole-dollar bounds covering every price in the catalog. */
  minPrice: number;
  maxPrice: number;
}

/**
 * Build the marketplace dataset: products annotated with their facets, plus
 * the facet lists with counts so empty options are never offered.
 */
export function buildMarketData(products: ProductDTO[]): MarketData {
  const packs = getCatalogPacks();

  // slug -> collection slugs, built once instead of per product.
  const themesBySlug = new Map<string, string[]>();
  for (const c of COLLECTIONS) {
    for (const p of packsInCollection(packs, c)) {
      const list = themesBySlug.get(p.slug);
      if (list) list.push(c.slug);
      else themesBySlug.set(p.slug, [c.slug]);
    }
  }

  const items: MarketItem[] = products.map((p) => {
    const themes = themesBySlug.get(p.slug) ?? [];
    return {
      ...p,
      type: packNoun(p.name),
      themes,
      // Title and tags carry the seller's own keywords, so searching "crow"
      // finds the raven pack even when the display name never says it.
      haystack: [p.name, p.title, p.category, ...p.tags].join(" ").toLowerCase(),
    };
  });

  const countBy = (pick: (i: MarketItem) => string[]) => {
    const n = new Map<string, number>();
    for (const i of items) for (const k of pick(i)) n.set(k, (n.get(k) ?? 0) + 1);
    return n;
  };

  const typeCounts = countBy((i) => [i.type]);
  const themeCounts = countBy((i) => i.themes);

  const prices = items.map((i) => i.priceCents / 100).filter((n) => n > 0);

  return {
    items,
    types: PACK_TYPES.filter((t) => typeCounts.has(t.id)).map((t) => ({
      id: t.id,
      label: t.label,
      count: typeCounts.get(t.id) ?? 0,
    })),
    themes: COLLECTIONS.filter((c) => themeCounts.has(c.slug))
      .map((c) => ({ id: c.slug, label: c.name, count: themeCounts.get(c.slug) ?? 0 }))
      .sort((a, b) => b.count - a.count),
    minPrice: prices.length ? Math.floor(Math.min(...prices)) : 0,
    maxPrice: prices.length ? Math.ceil(Math.max(...prices)) : 0,
  };
}

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "New arrivals" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A-Z" },
] as const;

export type SortId = (typeof SORTS)[number]["id"];
