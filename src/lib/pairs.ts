import { BUNDLES, familyOf } from "@/data/families";
import { COLLECTIONS, isBroadCollection, packsInCollection } from "@/data/collections";
import { getAllProductsSync, getCatalogPacks } from "@/lib/products";
import { withRating, type RatedProduct } from "@/lib/reviews";
import { packNoun } from "@/lib/seo";

/** What the "Pairs well with" row needs to show a pack and add it. */
export type PairPack = Pick<
  RatedProduct,
  | "slug"
  | "name"
  | "image"
  | "currency"
  | "sitePriceCents"
  | "regularCents"
  | "etsyUrl"
  | "onSite"
>;

const PACKS = getAllProductsSync()
  .filter((p) => p.onSite && !BUNDLES.includes(p.slug))
  .map(withRating);

/** Pack -> the themes it belongs to: "cat-overlays", "sakura-overlays". */
const THEMES = new Map<string, Set<string>>();
for (const c of COLLECTIONS.filter((c) => !isBroadCollection(c))) {
  for (const p of packsInCollection(getCatalogPacks(), c)) {
    THEMES.set(p.slug, (THEMES.get(p.slug) ?? new Set()).add(c.slug));
  }
}

/**
 * Up to `limit` packs of the same theme that add something to this one: emotes,
 * badges or panels for an overlay pack, an overlay pack for a set of emotes.
 * Another pack of the same kind only fills a gap, and versions of one design
 * are left out: they are already offered as colors or characters.
 */
export function pairsFor(slug: string, limit: number): PairPack[] {
  const mine = getAllProductsSync().find((p) => p.slug === slug);
  if (!mine) return [];
  const kind = packNoun(mine.name);
  const themes = THEMES.get(slug) ?? new Set<string>();
  const family = familyOf(slug)?.id;

  const scored = PACKS.flatMap((pack) => {
    const other = familyOf(pack.slug)?.id;
    if (pack.slug === slug || (family && family === other)) return [];
    const shared = [...(THEMES.get(pack.slug) ?? [])].filter((t) => themes.has(t)).length;
    const near = shared * 3 + (pack.category === mine.category ? 2 : 0);
    if (near === 0) return [];
    const otherKind = packNoun(pack.name);
    const completes = otherKind !== kind && (kind === "overlay" || otherKind === "overlay");
    return [{ pack, design: other ?? pack.slug, score: near + (completes ? 20 : 0) + (pack.rating ?? 0) / 5 }];
  }).sort((a, b) => b.score - a.score);

  const seen = new Set<string>();
  return scored
    .filter(({ design }) => !seen.has(design) && seen.add(design))
    .slice(0, limit)
    .map(({ pack }) => ({
      slug: pack.slug,
      name: pack.name,
      image: pack.image,
      currency: pack.currency,
      sitePriceCents: pack.sitePriceCents,
      regularCents: pack.regularCents,
      etsyUrl: pack.etsyUrl,
      onSite: pack.onSite,
    }));
}
