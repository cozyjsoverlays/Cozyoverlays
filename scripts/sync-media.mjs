/**
 * Pull every photo and the video from each Etsy listing into
 * src/data/pack-media.json, keyed by listing id.
 *
 * Why a separate file rather than editing the catalogue: src/data/packs.ts is
 * generated from the CSV export and src/data/rss-packs.json from the RSS
 * sync, so anything written into either comes back on the next run. This
 * overlay sits beside them and src/lib/products.ts merges it in, which means
 * a pack keeps its full media no matter which source it came from.
 *
 * The RSS feed carries one thumbnail per listing and no video at all, so the
 * 130 packs that arrived that way were showing a single 570px cover. That is
 * what this fixes.
 *
 * BEFORE REACHING FOR THIS: Etsy's own listings CSV export carries
 * IMAGE1..IMAGE10, and scripts/csv-to-packs.ts already reads them. That is
 * how 200 of the 272 packs got their photos. Re-exporting the CSV is the
 * cleaner fix for the 72 packs still on a single photo - no fetching at all,
 * straight from the shop's own export:
 *
 *   Etsy Shop Manager -> Settings -> Options -> Download Data
 *   -> "Currently for sale listings" -> save over scripts/etsy-listings.csv
 *   -> npx tsx scripts/csv-to-packs.ts
 *
 * The CSV has no video column, which is the one thing it cannot give you.
 * That is what this script is for.
 *
 * Two routes, best first:
 *   1. The Etsy Open API, when ETSY_API_KEY is set. Documented, stable, and
 *      the images come back as structured data.
 *   2. The public listing page, parsed for media URLs. No key needed. Etsy
 *      can change its markup, so the script reports per listing and fails
 *      loudly rather than silently writing nothing.
 *
 * Usage
 *   node scripts/sync-media.mjs                 every listing
 *   node scripts/sync-media.mjs --limit 5       try five first
 *   node scripts/sync-media.mjs --dry-run       report, write nothing
 *   node scripts/sync-media.mjs --only <slug>   one pack
 *   node scripts/sync-media.mjs --force         refetch listings already done
 *
 * Dependency-free: Node 18+ built-in fetch.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "src/data/pack-media.json");

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => {
  const i = args.indexOf(n);
  return i === -1 ? d : args[i + 1];
};
const DRY = flag("--dry-run");
const FORCE = flag("--force");
const ONLY = opt("--only", null);
const LIMIT = Number(opt("--limit", 0)) || 0;
const KEY = process.env.ETSY_API_KEY || "";

/** A plain client name. Never put the shop's own contact details in here. */
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------- catalogue */

/** Every pack that has a listing id, from both sources. */
function catalogue() {
  const out = new Map(); // listingId -> { id, slug }
  const add = (slug, etsy) => {
    const id = String(etsy || "").match(/\/listing\/(\d+)/)?.[1];
    if (id && !out.has(id)) out.set(id, { id, slug });
  };

  // Take every listing link, then name it from the nearest slug above it.
  // Pairing the two inside one regex missed any object whose fields sat far
  // apart - it found 27 of 60 - and a missed listing is a pack that never
  // gets its photos.
  const ts = fs.readFileSync(path.join(ROOT, "src/data/packs.ts"), "utf8");
  const slugAt = [...ts.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => ({
    i: m.index,
    slug: m[1],
  }));
  for (const m of ts.matchAll(/etsy:\s*"([^"]*\/listing\/\d+[^"]*)"/g)) {
    let name = "unknown";
    for (const s of slugAt) {
      if (s.i > m.index) break;
      name = s.slug;
    }
    add(name, m[1]);
  }

  const rssRaw = JSON.parse(
    fs.readFileSync(path.join(ROOT, "src/data/rss-packs.json"), "utf8"),
  );
  for (const p of Array.isArray(rssRaw) ? rssRaw : rssRaw.items || []) {
    add(p.slug, p.etsy);
  }

  return [...out.values()];
}

/* ------------------------------------------------------------- extraction */

/** Etsy serves every size from one path; this is the one worth storing. */
const fullSize = (u) =>
  u.replace(/il_[0-9a-zA-Z]+x[0-9a-zA-Z]+(?=\.)/, "il_fullxfull");

async function viaApi(id) {
  const get = async (what) => {
    const res = await fetch(
      `https://openapi.etsy.com/v3/application/listings/${id}/${what}`,
      { headers: { "x-api-key": KEY, "User-Agent": UA } },
    );
    if (res.status === 404) return null; // a listing may simply have no video
    if (!res.ok) throw new Error(`${what}: HTTP ${res.status}`);
    return res.json();
  };

  const images = await get("images");
  let video = null;
  try {
    const v = await get("videos");
    video = v?.results?.[0]?.video_url ?? null;
  } catch {
    // Videos are not on every plan's scope. Missing them is not a failure.
  }

  return {
    images: (images?.results ?? [])
      .map((i) => i.url_fullxfull || i.url_570xN)
      .filter(Boolean)
      .map(fullSize),
    video,
  };
}

async function viaPage(id) {
  const res = await fetch(`https://www.etsy.com/listing/${id}`, {
    headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" },
  });
  if (res.status === 403) {
    throw new Error("HTTP 403 - Etsy refused this client");
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  // Listing photos all live under one image id per photo; dedupe on that id
  // so the same photo at three sizes counts once, and keep page order.
  const seen = new Set();
  const images = [];
  for (const m of html.matchAll(
    /https:\/\/i\.etsystatic\.com\/[^\s"'\\<>]+?il_[0-9a-zA-Z]+x[0-9a-zA-Z]+\.(\d+)_[0-9a-z]+\.jpg/g,
  )) {
    const photoId = m[1];
    if (seen.has(photoId)) continue;
    seen.add(photoId);
    images.push(fullSize(m[0]));
  }

  const video =
    html.match(/https:\/\/v\.etsystatic\.com\/[^\s"'\\<>]+?\.mp4/)?.[0] ?? null;

  return { images, video };
}

/* -------------------------------------------------------------------- run */

const packs = catalogue();
const existing = fs.existsSync(OUT)
  ? JSON.parse(fs.readFileSync(OUT, "utf8"))
  : {};

let todo = packs;
if (ONLY) todo = todo.filter((p) => p.slug === ONLY);
if (!FORCE) todo = todo.filter((p) => !existing[p.id]?.images?.length);
if (LIMIT) todo = todo.slice(0, LIMIT);

console.log(
  `${packs.length} listings in the catalogue, ${todo.length} to fetch` +
    `${KEY ? " (Etsy API)" : " (public listing pages - set ETSY_API_KEY for the API)"}` +
    `${DRY ? " [dry run]" : ""}`,
);

let ok = 0;
let failed = 0;
let run = 0; // consecutive failures

for (const [i, pack] of todo.entries()) {
  try {
    const media = KEY ? await viaApi(pack.id) : await viaPage(pack.id);
    if (!media.images.length) throw new Error("no images found in the response");

    existing[pack.id] = { slug: pack.slug, ...media };
    ok++;
    run = 0;
    console.log(
      `  ${String(i + 1).padStart(3)}/${todo.length}  ${pack.slug}  ` +
        `${media.images.length} photos${media.video ? " + video" : ""}`,
    );
  } catch (err) {
    failed++;
    run++;
    console.warn(`  ${String(i + 1).padStart(3)}/${todo.length}  ${pack.slug}  FAILED: ${err.message}`);
    // Etsy refusing ten in a row means the route is blocked, not that ten
    // listings are odd. Stop rather than hammer it for another two hours.
    // Say it on the first one. Grinding through ten identical refusals
    // tells nobody anything and takes ten seconds to do it.
    if (!KEY && String(err.message).includes("403")) {
      console.error(
        "\nEtsy refuses its public listing pages for this client, so that " +
          "route is not usable here.\nMake a key at " +
          "https://www.etsy.com/developers/your-apps then run:\n" +
          "  ETSY_API_KEY=... npm run sync:media",
      );
      break;
    }
    if (run >= 10) {
      console.error("\nTen failures in a row - stopping.");
      break;
    }
  }

  // One request a second, which is well inside what a shop owner reading
  // their own listings should cost anyone.
  if (i < todo.length - 1) await sleep(1000);
}

console.log(`\n${ok} fetched, ${failed} failed.`);

if (DRY) {
  console.log("Dry run - nothing written.");
} else if (ok > 0) {
  const sorted = Object.fromEntries(
    Object.entries(existing).sort(([a], [b]) => a.localeCompare(b)),
  );
  fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
  const withVideo = Object.values(sorted).filter((m) => m.video).length;
  const photos = Object.values(sorted).reduce((n, m) => n + m.images.length, 0);
  console.log(
    `Wrote src/data/pack-media.json: ${Object.keys(sorted).length} listings, ` +
      `${photos} photos, ${withVideo} with video.`,
  );
}
