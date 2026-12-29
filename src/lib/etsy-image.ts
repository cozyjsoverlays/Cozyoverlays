/**
 * Etsy serves every listing photo in several sizes from one path. The catalog
 * stores the full-size file (about 400 KB each); a grid of 24 of those is over
 * 10 MB, so each place asks for the size it actually shows. Only the lightbox,
 * where the reader wants to look closely, uses the original.
 */
const SIZES = {
  /** Thumbnail strips. */
  thumb: "il_340x270",
  /** The small pinned covers in the hero. */
  small: "il_570xN",
  /** Cards in a grid. */
  card: "il_794xN",
  /** The main picture on a pack page. */
  large: "il_1140xN",
} as const;

export function etsyImage(url: string, size: keyof typeof SIZES): string {
  return url.replace(/\/il_fullxfull\./, `/${SIZES[size]}.`);
}
