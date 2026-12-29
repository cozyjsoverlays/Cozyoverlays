/**
 * Sort options for the shop. Kept apart from marketplace.ts, which imports the
 * whole catalog: the browser component needs these values, and importing them
 * from there shipped every pack a second time as JavaScript.
 */
export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "New arrivals" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A-Z" },
] as const;

export type SortId = (typeof SORTS)[number]["id"];
