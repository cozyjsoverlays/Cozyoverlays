import { BUNDLES, familyOfBundle } from "@/data/families";
import { getAllProductsSync, type ProductDTO } from "@/lib/products";
import { withRating, type RatedProduct } from "@/lib/reviews";

/** The ready-made bundles, in the order they are listed in families.ts. */
export function megaBundles(): RatedProduct[] {
  const bySlug = new Map(getAllProductsSync().map((p) => [p.slug, p]));
  return BUNDLES.flatMap((slug) => bySlug.get(slug) ?? []).map(withRating);
}

/** Everything that can go in a bundle: custom work is ordered by message. */
export function bundlePacks(): RatedProduct[] {
  return getAllProductsSync()
    .filter((p) => !p.slug.startsWith("custom-") && !BUNDLES.includes(p.slug))
    .map(withRating);
}

/** The packs inside a bundle, when they are also sold one by one. */
export function packsInBundle(slug: string): ProductDTO[] {
  const inside = familyOfBundle(slug)?.members.map((m) => m.slug) ?? [];
  const all = getAllProductsSync();
  return inside.flatMap((s) => all.find((p) => p.slug === s) ?? []);
}
