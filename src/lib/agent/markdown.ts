import { BLOG_POSTS } from "@/data/blog";
import { COLLECTIONS, packsInCollection } from "@/data/collections";
import { ABOUT_FACTS, TEXT_PAGES, type TextPage } from "@/data/text-pages";
import { CONTACT_EMAIL, FAQ, HOW_IT_WORKS, LINKS, SITE } from "@/data/site";
import { bestSellers } from "@/lib/best-sellers";
import { listingParts } from "@/lib/listing";
import { packShortName } from "@/lib/meta";
import { formatCents } from "@/lib/money";
import { getAllProductsSync, getCatalogPacks, type ProductDTO } from "@/lib/products";
import { reviewsForPack } from "@/lib/reviews";
import type { BlogBlock, BlogPost, FaqEntry } from "@/lib/types";

/**
 * The pages as Markdown, written from the same data as the pages themselves.
 * Served at /md/..., and at a page's own address to programs that ask for
 * text/markdown (next.config.mjs). Pages that are a tool or a form have none.
 */

const PACKS = getAllProductsSync();

const bullets = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");
const link = (label: string, path: string) =>
  `[${label.replace(/[[\]]/g, "\\$&")}](${SITE.url}${path})`;

const isCustom = (p: ProductDTO) => p.slug.startsWith("custom-");

function price(p: ProductDTO): string {
  const now = formatCents(p.sitePriceCents, p.currency);
  return p.sitePriceCents < p.regularCents
    ? `${now} (regular price ${formatCents(p.regularCents, p.currency)})`
    : now;
}

export const packLine = (p: ProductDTO) =>
  `${link(packShortName(p.name), `/shop/${p.slug}/`)}: ${price(p)}`;

export const postLine = (p: BlogPost) => link(p.title, `/blog/${p.slug}/`);

const packList = (packs: ProductDTO[]) => bullets(packs.map(packLine));

const questions = (faq: readonly FaqEntry[]) =>
  faq.flatMap((f) => [`### ${f.question}`, f.answer]);

function pack(p: ProductDTO): string[] {
  const { intro, included, notes } = listingParts(p.details ?? "");
  const { own, average } = reviewsForPack(p.slug, p.category);
  return [
    `# ${p.name}`,
    p.description,
    bullets([
      `${p.onSite ? "Price on this site" : "Price"}: ${price(p)}`,
      isCustom(p)
        ? `Made to order: ${link("how custom packs work", "/custom/")}`
        : p.onSite
          ? "Paid with PayPal, the download link comes by email, usually within a few hours"
          : "Sold only on Etsy",
      ...(p.etsyUrl ? [`${p.onSite ? "Also on" : "On"} Etsy: ${p.etsyUrl}`] : []),
      ...(average === null
        ? []
        : [`Rating: ${average.toFixed(1)} of 5, from ${own.length} Etsy review${own.length === 1 ? "" : "s"}`]),
    ]),
    ...(included.length ? ["## What is included"] : []),
    ...included.flatMap((g) => [
      ...(g.heading ? [`### ${g.heading}`] : []),
      ...(g.items.length ? [bullets(g.items)] : []),
    ]),
    "## About this pack",
    ...intro,
    ...notes,
    `![${p.name.replace(/[[\]]/g, "")}](${p.image})`,
  ];
}

function table({ columns, rows }: NonNullable<BlogBlock["table"]>): string {
  const row = (cells: string[]) => `| ${cells.map((c) => c.replace(/\|/g, "\\|")).join(" | ")} |`;
  return [row(columns), row(columns.map(() => "---")), ...rows.map(row)].join("\n");
}

const block = (b: BlogBlock) => [
  ...(b.heading ? [`## ${b.heading}`] : []),
  ...b.paragraphs,
  ...(b.steps ? [b.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")] : []),
  ...(b.list ? [bullets(b.list)] : []),
  ...(b.table ? [table(b.table)] : []),
  ...(b.after ?? []),
];

const post = (p: BlogPost): string[] => [
  `# ${p.title}`,
  `By ${SITE.shop}, ${p.date}${p.updated ? `, updated ${p.updated}` : ""}`,
  ...(p.answer ? [p.answer] : []),
  ...p.body.flatMap(block),
  ...(p.faq?.length ? ["## Common questions", ...questions(p.faq)] : []),
  ...(p.sources?.length
    ? ["## Sources", bullets(p.sources.map((s) => `[${s.label}](${s.href})`))]
    : []),
];

const textPage = (p: TextPage): string[] => [
  `# ${p.title}`,
  ...(p.updated ? [`Last updated ${p.updated}`] : []),
  ...(p.lead ? [p.lead] : []),
  ...(p.path === "/about/" ? [bullets(ABOUT_FACTS.map((f) => `${f.label}: ${f.value}`))] : []),
  ...(p.ways ? [bullets(p.ways.map((w) => `**${w.name}**: [${w.label}](${w.href}). ${w.text}`))] : []),
  ...p.sections.flatMap((s) => [`## ${s.heading}`, ...s.body]),
];

const collections = () =>
  bullets(COLLECTIONS.map((c) => `${link(c.name, `/collections/${c.slug}/`)}: ${c.blurb}`));

const home = (): string[] => [
  `# ${SITE.name}`,
  SITE.tagline,
  bullets(ABOUT_FACTS.map((f) => `${f.label}: ${f.value}`)),
  "## Best sellers",
  packList(bestSellers(8)),
  `All ${PACKS.length} packs are in ${link("the shop", "/shop/")}.`,
  "## Themes",
  collections(),
  "## How it works",
  HOW_IT_WORKS.map((s, i) => `${i + 1}. **${s.title}**: ${s.desc}`).join("\n"),
  "## Questions",
  ...questions(FAQ),
  "## More",
  bullets([
    link("Custom packs", "/custom/"),
    link("Free tools for streamers", "/free-tools/"),
    link("Blog", "/blog/"),
    link("About", "/about/"),
    `${link("Contact", "/contact/")}: ${CONTACT_EMAIL} or [Etsy messages](${LINKS.etsyContact})`,
  ]),
];

/** Page address -> its text, made only when it is asked for. */
const PAGES = new Map<string, () => string[]>([
  ["/", home],
  ...Object.values(TEXT_PAGES).map((p): [string, () => string[]] => [p.path, () => textPage(p)]),
  ["/shop/", () => ["# All packs", packList(PACKS)]],
  ["/collections/", () => ["# Collections", collections()]],
  [
    "/collections/best-sellers/",
    () => ["# Best sellers", "The packs with the most buyer reviews on Etsy.", packList(bestSellers(24))],
  ],
  ["/blog/", () => ["# Blog", bullets(BLOG_POSTS.map(postLine))]],
  ...COLLECTIONS.map((c): [string, () => string[]] => [
    `/collections/${c.slug}/`,
    () => {
      const inside = new Set(packsInCollection(getCatalogPacks(), c).map((p) => p.slug));
      return [`# ${c.name}`, c.blurb, packList(PACKS.filter((p) => inside.has(p.slug)))];
    },
  ]),
  ...PACKS.map((p): [string, () => string[]] => [`/shop/${p.slug}/`, () => pack(p)]),
  ...BLOG_POSTS.map((p): [string, () => string[]] => [`/blog/${p.slug}/`, () => post(p)]),
]);

/** "/shop/cat-forest/" -> "shop/cat-forest.md" */
const fileOf = (path: string) => `${path.slice(1, -1) || "index"}.md`;

const BY_FILE = new Map([...PAGES.keys()].map((path) => [fileOf(path), path]));

export const markdownFiles = () => [...BY_FILE.keys()];
export const pathOfFile = (file: string) => BY_FILE.get(file);

/** A page as Markdown; null when there is no such page or it has no text version. */
export function pageMarkdown(path: string): string | null {
  const parts = PAGES.get(path)?.();
  if (!parts) return null;
  return `${[...parts, `Source: ${SITE.url}${path}`]
    .join("\n\n")
    // The text is read away from the site, so its links need the domain.
    .replace(/\]\(\//g, `](${SITE.url}/`)}\n`;
}
