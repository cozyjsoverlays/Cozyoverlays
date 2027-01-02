/**
 * Writes src/data/pack-links.json: the download link of every pack, encrypted.
 * The repository is public, so the links must never be in it in clear.
 * Also writes src/data/packs-on-site.json: which packs have one. Only those are
 * sold through PayPal; a pack without a link is sold on Etsy, which delivers it.
 *
 *   node scripts/pack-links.mjs <private folder> [review file]
 *
 * The free pack's link goes into the same encrypted file, under "free-pack".
 *
 * The private folder is outside the repository. It holds liens-packs.json (the
 * pack and Drive folder pairs), pack-gratuit.txt (the free pack's link) and
 * cle-hostinger.txt (the key, made here the first time). The review file is what
 * liens-packs.html saves: the shop's own yes, no or new link for a pack. A pair
 * marked "check" counts only after a yes.
 */
import { createCipheriv, randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [folder, reviewFile] = process.argv.slice(2);
if (!folder) throw new Error("Usage: node scripts/pack-links.mjs <private folder> [review file]");

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const review = reviewFile ? read(reviewFile) : {};

const isDrive = (link) => /^https:\/\/(drive|docs)\.google\.com\//.test(link);
const links = {};
const without = [];
for (const { slug, status, id } of read(join(folder, "liens-packs.json"))) {
  const { v: verdict, l: own } = review[slug] ?? {};
  if (own && !isDrive(own)) {
    throw new Error(`Not a Google Drive link for ${slug}`);
  }
  const sure = verdict !== "no" && (status === "ok" || verdict === "yes");
  if (own) links[slug] = own;
  else if (id && sure) links[slug] = `https://drive.google.com/drive/folders/${id}`;
  else without.push(slug);
}

const slugs = Object.keys(links).sort();
links["free-pack"] = readFileSync(join(folder, "pack-gratuit.txt"), "utf8").trim();
if (!isDrive(links["free-pack"])) throw new Error("pack-gratuit.txt is not a Google Drive link");

const keyFile = join(folder, "cle-hostinger.txt");
if (!existsSync(keyFile)) writeFileSync(keyFile, randomBytes(32).toString("hex"));
const key = Buffer.from(readFileSync(keyFile, "utf8").trim(), "hex");

const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const data = Buffer.concat([cipher.update(JSON.stringify(links)), cipher.final(), cipher.getAuthTag()]);
writeFileSync(
  new URL("../src/data/pack-links.json", import.meta.url),
  `${JSON.stringify({ iv: iv.toString("base64"), data: data.toString("base64") }, null, 2)}\n`,
);
writeFileSync(
  new URL("../src/data/packs-on-site.json", import.meta.url),
  `${JSON.stringify(slugs, null, 2)}\n`,
);
console.log(`${slugs.length} packs with a link, ${without.length} without.`);
