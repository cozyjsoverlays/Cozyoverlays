/**
 * Splits an Etsy listing text into the parts the pack page shows under
 * "Product details". Nothing is rewritten: every line of the listing ends up
 * in one of the three parts, in its own order.
 */

export interface ListingGroup {
  /** "Panels", "Twitch Emotes". Empty for lines that come before a heading. */
  heading: string;
  items: string[];
}

export interface ListingParts {
  intro: string[];
  included: ListingGroup[];
  /** License note, contact, tools used. */
  notes: string[];
}

const BULLET = /^[✅✔•\-*]\s*/;
/** The last of these starts the list of files. */
const LIST_START =
  /package includes|what you.?ll receive|^includes?\s*:|what.?s included|you.?ll (get|receive)\s*:/i;
const LIST_END =
  /^•?\s*(feel free|please note|important|if you (have any|may only)|if you.?ve|less$|.*\bby\s*:|🖌|🔗|thank|want a matching|✅\s*(if you want|custom animated))/i;

export function listingParts(details: string): ListingParts {
  const lines = details
    .split("\n")
    .map((l) => l.trim())
    // Drops "-----" rules and the "Less" button text that came with the export.
    .filter((l) => /[a-z0-9]/i.test(l) && !/^less$/i.test(l));

  let start = -1;
  lines.forEach((l, i) => {
    if (LIST_START.test(l)) start = i;
  });
  if (start < 0) {
    const firstTick = lines.findIndex((l) => /^✅/.test(l));
    if (firstTick < 0) return { intro: lines, included: [], notes: [] };
    start = firstTick - 1;
  }
  const stop = lines.findIndex((l, i) => i > start && LIST_END.test(l));
  const end = stop < 0 ? lines.length : stop;

  const included: ListingGroup[] = [];
  for (const line of lines.slice(start + 1, end)) {
    if (!BULLET.test(line) && line.length < 80) {
      included.push({ heading: line.replace(/\s*:\s*$/, ""), items: [] });
      continue;
    }
    if (included.length === 0) included.push({ heading: "", items: [] });
    included[included.length - 1].items.push(line.replace(BULLET, ""));
  }

  return {
    // The line that opens the list is a heading of its own on the page.
    intro: lines.slice(0, Math.max(start, 0)),
    included,
    notes: lines.slice(end),
  };
}
