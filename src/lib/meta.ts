import type { Metadata } from "next";
import { packNoun } from "@/lib/seo";

/**
 * Search-result titles and descriptions.
 *
 * Google cuts titles at roughly 60 characters and descriptions at roughly 155.
 * Everything here keeps the words that identify the page inside that space,
 * and only states what the catalog already says about a pack.
 */

const BRAND = " · CozyOverlays";
export const MAX_TITLE = 60;
export const MAX_DESCRIPTION = 155;

/** Preview image for shared links to pages that have no picture of their own. */
export const SHARE_IMAGE = {
  url: "https://i.etsystatic.com/61635066/r/il/316113/7805031188/il_fullxfull.7805031188_mn58.jpg",
  alt: "Cat Forest animated stream overlay pack by CozyJsStudio",
};

/**
 * Adds the brand when it fits, and leaves it off when it would be cut. A title
 * that is too long on its own loses its closing "(aside)" first.
 */
export function metaTitle(title: string): NonNullable<Metadata["title"]> {
  const t = title.length > MAX_TITLE ? title.replace(/\s*\([^()]*\)$/, "") : title;
  const branded = t + BRAND;
  return { absolute: branded.length <= MAX_TITLE ? branded : t };
}

/** Cut at a word boundary, without leaving dangling punctuation. */
export function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").replace(/ ([.,!])/g, "$1").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:|&\-–.…]+$/, "")}…`;
}

/** Drops listing boilerplate: "(Digital Download)", "(Twitch/YouTube/Kick)". */
function withoutBoilerplate(name: string): string {
  return name
    .replace(/\s*\((?:digital download|twitch\/youtube\/kick)\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * A pack's name, short enough for a search result and still saying what it is.
 *
 *   "Matcha Cat Animated Stream Package: For Twitch Overlay, YouTube, Kick"
 *     -> "Matcha Cat Animated Twitch Overlay Package"
 */
export function packShortName(name: string): string {
  const full = withoutBoilerplate(name);

  // The part before ":" or "|" names the pack, unless it is only the generic
  // "Animated Stream Pack: <the real name>".
  const parts = full.split(/\s*[:|]\s*/);
  const generic = /^animated stream pack(age)?$/i.test(parts[0]);
  let s = (generic && parts[1] ? parts[1] : parts[0]).replace(/,.*$/, "").trim();

  // Say "Twitch Overlay": it is what these packs are and what people search.
  s = s
    .replace(/\s+Overlay Animated Stream (Pack(?:age)?)\b/i, " Animated Twitch Overlay $1")
    .replace(/\bTwitch Animated Stream (Pack(?:age)?)\b/i, "Animated Twitch Overlay $1")
    .replace(/\bTwitch Full Stream (Pack(?:age)?)\b/i, "Twitch Overlay $1")
    .replace(/\bStream Twitch\b/i, "Twitch");
  if (!/twitch|tiktok|overlay/i.test(s)) {
    s = s.replace(/\bStream (Pack(?:age)?)\b/i, "Twitch Overlay $1");
  }
  if (!/twitch|tiktok|discord|stream|overlay/i.test(s)) s = `${s} for Twitch`;

  // Still too long: drop the least useful words first.
  for (const [re, to] of [
    [/\s+and\s+/i, " & "],
    [/\bAnimated\s+/i, ""],
    [/\s+Pack(age)?$/i, ""],
  ] as Array<[RegExp, string]>) {
    if (s.length <= MAX_TITLE) break;
    s = s.replace(re, to);
  }
  return clip(s, MAX_TITLE);
}

/**
 * Search-result titles for the whole catalog, by slug. Two packs can shorten to
 * the same words; those keep more of their full name so the titles differ.
 */
export function packTitles(packs: readonly { slug: string; name: string }[]): Map<string, string> {
  const uses = new Map<string, number>();
  for (const p of packs) {
    const s = packShortName(p.name);
    uses.set(s, (uses.get(s) ?? 0) + 1);
  }
  return new Map(
    packs.map((p) => {
      const s = packShortName(p.name);
      return [p.slug, uses.get(s) === 1 ? s : clip(withoutBoilerplate(p.name), MAX_TITLE)];
    }),
  );
}

/**
 * True when an imported description says nothing about the pack: delivery
 * boilerplate, a comma or pipe separated keyword list, or a few stray words.
 */
export function isWeakDescription(text: string): boolean {
  const t = text.trim();
  return (
    t.length < 70 ||
    /^this is a digital product/i.test(t) ||
    /^stream overlay,/i.test(t) ||
    /custom order|digital download/i.test(t) ||
    (t.match(/\|/g)?.length ?? 0) >= 2 ||
    (t.match(/overlays?\b/gi)?.length ?? 0) >= 5
  );
}

const KIND_TEXT = {
  badges: ["ready to upload to your Twitch channel", "Instant digital download."],
  emotes: ["ready to upload to your Twitch channel", "Instant digital download."],
  panels: ["matching profile panels for your Twitch channel page", "Instant digital download."],
} as const;

/**
 * A description built from the pack's own name and contents, used only when
 * the imported one is weak. The longest version that fits is chosen.
 */
export function packDescription(pack: {
  name: string;
  description: string;
  features: readonly string[];
}): string {
  if (!isWeakDescription(pack.description)) return pack.description;

  const short = packShortName(pack.name);
  const kind = packNoun(pack.name);

  // Badge, emote and panel sets carry the overlay feature list in the source
  // data ("Animated Screens" on a badge set), so it is not repeated here.
  if (kind !== "overlay") {
    const [use, delivery] = KIND_TEXT[kind];
    return clip(`${short} - ${use}. ${delivery}`, MAX_DESCRIPTION);
  }

  const items = pack.features.map((f) => f.toLowerCase());
  // A screens-only pack is already called "Screens": name the scenes instead.
  const contents =
    items.join() === "animated screens"
      ? "animated Starting Soon, BRB & Ending scenes"
      : items.length
        ? items.join(", ").replace(/, ([^,]*)$/, " & $1")
        : "screens, alerts & panels";
  const where = /tiktok/i.test(pack.name)
    ? "TikTok Live"
    : "Twitch, YouTube & Kick";

  const options = [
    `${short} with ${contents}. Works in OBS, Streamlabs & StreamElements for ${where}. Instant download.`,
    `${short} with ${contents}. For ${where}, in OBS or Streamlabs. Instant download.`,
    `${short} with ${contents}. Ready for OBS & Streamlabs. Instant download.`,
    `${short} with ${contents}. Instant download.`,
    `${short} with ${contents}.`,
  ];
  return options.find((o) => o.length <= MAX_DESCRIPTION) ?? clip(options[4], MAX_DESCRIPTION);
}

/** A collection's blurb plus how many packs it holds, when both fit. */
export function collectionDescription(blurb: string, count: number): string {
  const packs = `${count} pack${count === 1 ? "" : "s"}`;
  const options = [
    `${blurb} ${packs} for Twitch, YouTube, Kick & TikTok. Instant download.`,
    `${blurb} ${packs} for Twitch, YouTube & Kick.`,
    `${blurb} ${packs}, instant download.`,
    blurb,
  ];
  return options.find((o) => o.length <= MAX_DESCRIPTION) ?? clip(blurb, MAX_DESCRIPTION);
}
