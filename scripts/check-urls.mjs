#!/usr/bin/env node
/**
 * Guard every URL the live site publishes.
 *
 *   node scripts/check-urls.mjs --save seo/before.json
 *   node scripts/check-urls.mjs --baseline seo/before.json --save seo/after.json
 *
 * Reads the live URL list (seo/live-urls.txt), asks a local production build
 * for each path, and fails on anything that would cost us an indexed page:
 *
 *   - 404 or any non-OK status
 *   - a redirect other than the site's own trailing-slash one
 *   - a changed <title> or <link rel="canonical">, compared with a baseline
 *
 * On trailing slashes: the sitemap lists paths without one, the static server
 * answers them 200 directly, and Hostinger answers them 308 -> path + "/".
 * Both are the site's normal behaviour, so both pass; a redirect anywhere
 * else does not.
 *
 * Options
 *   --base <url>        server to test        (default http://localhost:3210)
 *   --urls <file>       URL list              (default seo/live-urls.txt)
 *   --save <file>       write a snapshot of every title/canonical
 *   --baseline <file>   compare against a snapshot written earlier
 *   --concurrency <n>   parallel requests     (default 12)
 */

import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const BASE = arg("base", "http://localhost:3210").replace(/\/$/, "");
const URLS = arg("urls", "seo/live-urls.txt");
const SAVE = arg("save", null);
const BASELINE = arg("baseline", null);
const CONCURRENCY = Number(arg("concurrency", "12"));

const pick = (html, re) => {
  const m = html.match(re);
  return m ? m[1].trim().replace(/\s+/g, " ") : null;
};
const titleOf = (html) => pick(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
const canonicalOf = (html) =>
  pick(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ??
  pick(html, /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);

/** Request one path, allowing only the trailing-slash redirect. */
async function check(path) {
  const row = { path, status: 0, redirect: null, title: null, canonical: null, problems: [] };

  let res;
  try {
    res = await fetch(BASE + path, { redirect: "manual" });
  } catch (err) {
    row.problems.push(`request failed: ${err.message}`);
    return row;
  }
  row.status = res.status;

  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get("location") ?? "";
    const to = new URL(loc, BASE + path).pathname;
    row.redirect = to;

    const isSlashOnly = to === (path.endsWith("/") ? path : path + "/");
    if (!isSlashOnly) {
      row.problems.push(`redirects to ${to} (not the trailing-slash redirect)`);
      return row;
    }
    if (res.status !== 301 && res.status !== 308) {
      row.problems.push(`trailing-slash redirect is ${res.status}, not a permanent 301/308`);
    }
    try {
      res = await fetch(BASE + to, { redirect: "manual" });
      row.status = res.status;
    } catch (err) {
      row.problems.push(`follow-up request failed: ${err.message}`);
      return row;
    }
    if (res.status >= 300 && res.status < 400) {
      row.problems.push(`redirect chain: ${to} redirects again`);
      return row;
    }
  }

  if (res.status === 404) {
    row.problems.push("404 - this URL is indexed and would be lost");
    return row;
  }
  if (!res.ok) {
    row.problems.push(`status ${res.status}`);
    return row;
  }

  const html = await res.text();
  row.title = titleOf(html);
  row.canonical = canonicalOf(html);
  if (!row.title) row.problems.push("no <title>");
  if (!row.canonical) row.problems.push("no canonical tag");
  return row;
}

/** Run `work` over `items`, at most `limit` at a time. */
async function pool(items, limit, work) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await work(items[i]);
      }
    }),
  );
  return out;
}

const urls = readFileSync(URLS, "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

const paths = [...new Set(urls.map((u) => new URL(u).pathname || "/"))];

const baseline = BASELINE ? JSON.parse(readFileSync(BASELINE, "utf8")) : null;

console.log(`Checking ${paths.length} paths against ${BASE}`);
if (baseline) console.log(`Comparing titles and canonicals with ${BASELINE}`);

const rows = await pool(paths, CONCURRENCY, check);

// Compare against the baseline. A canonical is compared by pathname: the
// baseline may have been taken from a different origin.
if (baseline) {
  const byPath = new Map(baseline.rows.map((r) => [r.path, r]));
  for (const row of rows) {
    const was = byPath.get(row.path);
    if (!was || was.problems.length) continue;
    if (was.title && row.title && was.title !== row.title) {
      row.problems.push(`title changed: "${was.title}" -> "${row.title}"`);
    }
    const p = (c) => {
      try {
        return new URL(c).pathname;
      } catch {
        return c;
      }
    };
    if (was.canonical && row.canonical && p(was.canonical) !== p(row.canonical)) {
      row.problems.push(`canonical changed: ${was.canonical} -> ${row.canonical}`);
    }
  }
}

const failed = rows.filter((r) => r.problems.length);

if (failed.length) {
  console.log(`\n${failed.length} problem${failed.length === 1 ? "" : "s"}:\n`);
  for (const r of failed) {
    console.log(`  ${r.path}  [${r.status}]`);
    for (const p of r.problems) console.log(`      ${p}`);
  }
}

if (SAVE) {
  mkdirSync(dirname(SAVE), { recursive: true });
  writeFileSync(SAVE, JSON.stringify({ base: BASE, at: new Date().toISOString(), rows }, null, 2));
  console.log(`\nSnapshot written to ${SAVE}`);
}

console.log(
  `\nTotal URLs: ${rows.length}    Passed: ${rows.length - failed.length}    Failed: ${failed.length}`,
);
process.exit(failed.length ? 1 : 0);
