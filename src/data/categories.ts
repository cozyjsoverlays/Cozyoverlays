import type { Category } from "@/lib/types";

/**
 * Browse-by-animal links, used in the footer.
 *
 * Each one points at the themed collection page for that animal. They used to
 * deep-link into `/shop?category=…`, which was wrong in two ways: several
 * entries pointed at the wrong filter (Wolves went to `japanese`, Otters to
 * `frog`) or at an unfiltered `/shop`, and the shop no longer reads a
 * `category` param at all, so every one of them was a dead end that landed on
 * the full catalog.
 *
 * Counts are not stored here. They were hand-written and had drifted (Cats
 * said 22 against 30 in the catalog); `categoryCounts()` reads them from the
 * collection each link points at, so they cannot go stale again.
 */
export const CATEGORIES: Category[] = [
  { name: "Cats", emoji: "🐱", count: 0, href: "/collections/cat-overlays/" },
  { name: "Wolves", emoji: "🐺", count: 0, href: "/collections/wolf-overlays/" },
  { name: "Bears & Pandas", emoji: "🐻", count: 0, href: "/collections/bear-overlays/" },
  { name: "Foxes", emoji: "🦊", count: 0, href: "/collections/fox-overlays/" },
  { name: "Otters", emoji: "🦦", count: 0, href: "/collections/otter-overlays/" },
  { name: "Dogs", emoji: "🐶", count: 0, href: "/collections/dog-overlays/" },
  { name: "Dragons", emoji: "🐉", count: 0, href: "/collections/dragon-overlays/" },
  { name: "Bunnies", emoji: "🐰", count: 0, href: "/collections/bunny-overlays/" },
  { name: "Frogs", emoji: "🐸", count: 0, href: "/collections/frog-overlays/" },
  { name: "Raccoons", emoji: "🦝", count: 0, href: "/collections/raccoon-overlays/" },
  { name: "Ravens & Crows", emoji: "🐦‍⬛", count: 0, href: "/collections/raven-crow-overlays/" },
  { name: "TikTok Sets", emoji: "🎵", count: 0, href: "/collections/tiktok-bundles/" },
];

/**
 * Fill in each link's pack count from the collection it points at, so the
 * number shown always matches what the visitor lands on.
 */
export function categoryCounts(
  countBySlug: (slug: string) => number,
): Category[] {
  return CATEGORIES.map((c) => ({
    ...c,
    count: countBySlug(c.href.replace(/^\/collections\/|\/$/g, "")),
  }));
}
