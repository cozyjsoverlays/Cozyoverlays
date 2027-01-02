import { PACKS } from "@/data/packs";
import rssPacks from "@/data/rss-packs.json";
import packMedia from "@/data/pack-media.json";
import packVideos from "@/data/pack-videos.json";
import packListings from "@/data/pack-listings.json";
import movedPacks from "@/data/moved-packs.json";
import packContents from "@/data/pack-contents.json";
import packsOnSite from "@/data/packs-on-site.json";
import type { Pack, PackFeature } from "@/lib/types";
import { packPlatforms, packTags } from "@/lib/seo";
import { affiliateEtsyUrl, ETSY_SHOP_HOST } from "@/lib/etsy-url";
import { packDescription } from "@/lib/meta";
import { sitePrice } from "@/lib/site-price";

/** Etsy listing id from a pack's buy URL (null when it falls back to the shop). */
function listingId(etsy?: string): string | null {
  const m = (etsy || "").match(/\/listing\/(\d+)/);
  return m ? m[1] : null;
}

/**
 * Full catalog = the CSV-generated PACKS plus newest listings auto-synced from
 * the Etsy RSS feed (src/data/rss-packs.json, updated monthly by
 * scripts/sync-rss.mjs). CSV packs win on any duplicate slug or listing id;
 * new RSS packs are shown first.
 */
/** Etsy image fingerprint - the numeric asset id identifies the same artwork
 *  even when the URL size/hash segments differ. */
function imageKey(image?: string): string | null {
  const m = (image || "").match(/\/(\d{9,})\//);
  return m ? m[1] : null;
}

/**
 * Addresses packs used to have, and the address each pack has now. The JSON is
 * the list the server redirects (next.config.mjs). New ones are found below:
 * when the store sync brings a pack the CSV already had, the two records are
 * folded together and one address is dropped.
 */
const MOVED = new Map<string, string>(Object.entries(movedPacks));

const ALL_PACKS: Pack[] = (() => {
  // Merge CSV + RSS-synced packs, then collapse entries that are really the
  // same product. The same pack can arrive twice - once from the CSV export
  // (long truncated slug, often no deep-link) and once from the store sync
  // (clean slug + exact listing URL) - so dedupe on slug, listing id AND
  // artwork, keeping whichever entry actually deep-links to its listing.
  const merged = [...(rssPacks as Pack[]), ...PACKS];
  const bySlug = new Map<string, Pack>();
  const byId = new Map<string, string>(); // listing id -> winning slug
  const byImg = new Map<string, string>(); // artwork  -> winning slug

  /**
   * Combine two records of the same product. Neither source is complete: the
   * store sync carries the exact listing link, while the CSV export carries the
   * real title, description, tags and full photo gallery. Take the best of each
   * rather than discarding a copy.
   */
  const combine = (a: Pack, b: Pack): Pack => ({
    ...a,
    ...b,
    // Keep whichever actually deep-links to the listing.
    etsy: listingId(a.etsy) ? a.etsy : b.etsy,
    // Prefer richer content wherever one side has it.
    title: a.title ?? b.title,
    details: a.details ?? b.details,
    tags: a.tags?.length ? a.tags : b.tags,
    images: (a.images?.length ?? 0) >= (b.images?.length ?? 0) ? a.images : b.images,
    compareAt: a.compareAt ?? b.compareAt,
    feedPrice: a.feedPrice && b.feedPrice,
    isNew: a.isNew || b.isNew,
    bestseller: a.bestseller || b.bestseller,
  });

  for (const pack of merged) {
    const id = listingId(pack.etsy);
    const img = imageKey(pack.image);
    const rivalSlug =
      (id && byId.get(id)) || (img && byImg.get(img)) || (bySlug.has(pack.slug) ? pack.slug : null);

    if (rivalSlug) {
      const rival = bySlug.get(rivalSlug);
      if (rival) {
        // Same product seen twice - fold the two records together under the
        // incumbent's slug (it was first, so links to it already exist).
        bySlug.set(rivalSlug, { ...combine(rival, pack), slug: rival.slug });
        if (pack.slug !== rival.slug) MOVED.set(pack.slug, rival.slug);
        if (id) byId.set(id, rivalSlug);
        if (img) byImg.set(img, rivalSlug);
        continue;
      }
    }

    bySlug.set(pack.slug, pack);
    if (id) byId.set(id, pack.slug);
    if (img) byImg.set(img, pack.slug);
  }

  return [...bySlug.values()];
})();

const LIVE_SLUGS = new Set(ALL_PACKS.map((p) => p.slug));

/** Where a pack's old address leads now; null when the address is not an old one. */
export function movedPack(slug: string): string | null {
  if (LIVE_SLUGS.has(slug)) return null;
  let to = MOVED.get(slug);
  // An address can have changed more than once.
  for (let i = 0; to && !LIVE_SLUGS.has(to) && i < 5; i++) to = MOVED.get(to);
  return to && LIVE_SLUGS.has(to) ? to : null;
}

/** Every old address that still has a pack to lead to. */
export function movedSlugs(): string[] {
  return [...MOVED.keys()].filter((slug) => movedPack(slug));
}

/** UI-facing product shape (features deserialized, price kept as cents). */
export interface ProductDTO {
  id: string;
  slug: string;
  name: string;
  /** Full Etsy listing title (keyword-rich) for SEO metadata. */
  title: string;
  category: string;
  description: string;
  /** Full listing description from Etsy. */
  details: string | null;
  /** Seller's own Etsy tags. */
  tags: string[];
  priceCents: number;
  /** Original price in cents when the pack is on sale (strikethrough framing). */
  compareAtCents: number | null;
  /** The price before any sale. */
  regularCents: number;
  /** The price when bought on this site. */
  sitePriceCents: number;
  currency: string;
  image: string;
  /** All listing photos, first is the cover. */
  images: string[];
  video: string | null;
  features: string[];
  bestseller: boolean;
  isNew: boolean;
  etsyUrl: string | null;
  /** Sold here through PayPal, because the site can deliver it by itself. */
  onSite: boolean;
}

/**
 * The storefront reads from the STATIC catalog in `src/data/packs.ts`. The site
 * is a static export that sells on Etsy, so there's no database or server - it
 * deploys as plain files on any host.
 */

/** Parse a display price like "$24.00" / "24" into integer cents. */
function priceToCents(price: string): number {
  const n = parseFloat(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}

/**
 * What the TikTok and screens-only packs hold, seen in their delivery folders.
 * Both catalogue sources give every pack the list of a full package, so these
 * promised panels, emotes and badges that are not in them.
 */
const CONTENTS = packContents as Record<string, PackFeature[]>;

/** The packs with a download link (scripts/pack-links.mjs). A new pack from the
 *  weekly sync is not in it, so until it has a link only Etsy sells it. */
const ON_SITE = new Set<string>(packsOnSite);

const contentsOf = (p: Pack): PackFeature[] => CONTENTS[p.slug] ?? p.features;

/**
 * Packs synced from the RSS feed arrive with only a name, price and cover
 * photo - the feed carries nothing else. Rather than leaving those pages thin,
 * fall back to what is genuinely true of every pack in this shop: the delivery
 * method and the file formats. No pack-specific claims are invented.
 */
function standardDetails(p: Pack): string {
  const features = contentsOf(p);
  const assets = features.length
    ? features.join(", ")
    : "animated screens, alerts and panels";
  const platforms = packPlatforms(p.name);
  return [
    `${p.name} - a cozy animated set for ${platforms}.`,
    "",
    "INSTANT DIGITAL DOWNLOAD",
    "This is a digital product - nothing physical will be shipped.",
    "When you purchase, you receive a PDF containing a direct link to a Google Drive folder with the complete package.",
    "",
    "Package includes",
    `✅ ${assets}`,
    "✅ Animated files as transparent .WEBM (loop-ready)",
    "✅ Static .PNG versions included",
    `✅ Sized for ${platforms}`,
    "✅ Works with OBS Studio, Streamlabs and StreamElements",
    "",
    "Licensed for personal use on your own channels. Resale or redistribution is not permitted.",
  ].join("\n");
}

/**
 * The video of each Etsy listing, and its photos where the catalogue has one,
 * keyed by listing id (scripts/sync-media.mjs writes the same shape). A video
 * that shows something else than the pack is left out.
 *
 * It is an overlay because both catalogue sources are generated - packs.ts
 * from the CSV, rss-packs.json from the feed - so media written into either
 * would be lost on the next sync. The RSS feed in particular carries one
 * thumbnail and no video, which is why its packs need this to show a listing
 * properly.
 */
const MEDIA = packMedia as Record<
  string,
  { images?: string[]; video?: string | null }
>;

/**
 * The shop's own preview videos, by pack slug. The files are in
 * public/previews: silent, 960px wide, about 2 MB each. To add one, put
 * <slug>.mp4 there and a line in the JSON.
 */
const VIDEOS = packVideos as Record<string, string>;

/**
 * The Etsy listing of a pack whose catalogue row links to the shop only, or to
 * a sibling's listing. Each was found on the shop's page by its cover photo.
 * Read here and not in ALL_PACKS: there, two packs of one listing would be
 * folded into one address.
 */
const LISTINGS = packListings as Record<string, string>;

const etsyLink = (p: Pack) =>
  LISTINGS[p.slug] ? `https://${ETSY_SHOP_HOST}/listing/${LISTINGS[p.slug]}` : p.etsy;

function mediaFor(etsy: string | undefined) {
  const id = String(etsy ?? "").match(/\/listing\/(\d+)/)?.[1];
  return id ? MEDIA[id] : undefined;
}

function packToDTO(p: Pack): ProductDTO {
  const etsy = etsyLink(p);
  const extra = mediaFor(etsy);
  // The catalogue wins where it already has more: a hand-checked CSV row
  // should not be thinned out by a listing that has since lost photos.
  const images =
    (p.images?.length ?? 0) >= (extra?.images?.length ?? 0)
      ? (p.images ?? [])
      : (extra?.images ?? []);

  const priceCents = priceToCents(p.price);
  const compareAtCents = p.compareAt ? priceToCents(p.compareAt) : null;
  const onSite = ON_SITE.has(p.slug);

  return {
    id: p.slug,
    slug: p.slug,
    name: p.name,
    title: p.title ?? p.name,
    category: p.category,
    // Imported blurbs that say nothing about the pack are replaced by one built
    // from its own name and contents.
    description: packDescription({
      name: p.name,
      // The imported blurb repeats the full-package list: build a true one.
      description: CONTENTS[p.slug] ? "" : p.description,
      features: contentsOf(p),
    }),
    details: p.details ?? standardDetails(p),
    tags: p.tags?.length ? p.tags : packTags(p.name, p.category),
    priceCents,
    compareAtCents,
    ...sitePrice({
      priceCents,
      compareAtCents,
      // The site's own sale does not exist on Etsy.
      noSale: p.feedPrice || !onSite,
    }),
    currency: "USD",
    image: p.image,
    images: images.length ? images : [p.image],
    video: p.video ?? VIDEOS[p.slug] ?? extra?.video ?? null,
    features: contentsOf(p),
    bestseller: p.bestseller ?? false,
    isNew: p.isNew ?? false,
    // Force every buy link onto the shop's own subdomain so the visit is
    // credited to the shop, whatever the source data says.
    etsyUrl: affiliateEtsyUrl(etsy),
    onSite,
  };
}

/**
 * A product as a grid card needs it. Grids are client components, so every
 * field they receive is serialised into the page: the full listing text of 272
 * packs was most of the weight of the home, shop and collection pages.
 */
export function toCardProduct(p: ProductDTO): ProductDTO {
  return { ...p, title: p.name, details: null, tags: [] };
}

/** The full merged catalog as raw Pack objects (CSV + RSS-synced). */
export function getCatalogPacks(): Pack[] {
  return ALL_PACKS;
}

export async function getAllProducts(): Promise<ProductDTO[]> {
  return ALL_PACKS.map(packToDTO);
}

/** Synchronous variant for client components (wishlist page etc.). */
export function getAllProductsSync(): ProductDTO[] {
  return ALL_PACKS.map(packToDTO);
}

/** A limited set for the homepage featured section (prefers bestsellers). */
export async function getFeaturedProducts(limit = 8): Promise<ProductDTO[]> {
  const sorted = [...ALL_PACKS].sort(
    (a, b) => Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)),
  );
  return sorted.slice(0, limit).map(packToDTO);
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductDTO | null> {
  const p = ALL_PACKS.find((x) => x.slug === slug);
  return p ? packToDTO(p) : null;
}
