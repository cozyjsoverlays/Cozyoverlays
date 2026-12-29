import { familyOf } from "@/data/families";

export interface PackGroup<T> {
  key: string;
  /** The pack the card opens on. */
  lead: T;
  /** Every version to choose from, the lead included. Empty for a lone pack. */
  options: T[];
}

/**
 * One entry per design: packs of the same family fold into the first of them.
 * `pool` is where the other versions are looked up; a filtered list passes the
 * whole catalog, so a card found by "wolf" still offers the cat.
 */
export function groupPacks<T extends { slug: string }>(packs: T[], pool: T[] = packs): PackGroup<T>[] {
  const bySlug = new Map(pool.map((p) => [p.slug, p]));
  const seen = new Set<string>();
  const groups: PackGroup<T>[] = [];
  for (const lead of packs) {
    const family = familyOf(lead.slug);
    if (!family) {
      groups.push({ key: lead.slug, lead, options: [] });
      continue;
    }
    if (seen.has(family.id)) continue;
    seen.add(family.id);
    const options = family.members.flatMap((m) => bySlug.get(m.slug) ?? []);
    groups.push({ key: family.id, lead, options: options.length > 1 ? options : [] });
  }
  return groups;
}
