import { BLOG_POSTS } from "@/data/blog";
import { COLLECTIONS } from "@/data/collections";
import { SITE } from "@/data/site";
import { TEXT_PAGES } from "@/data/text-pages";
import { getAllProductsSync } from "@/lib/products";
import { TOOLS } from "@/lib/tools-config";

export const dynamic = "force-static";

/**
 * The last day the pages themselves changed: their text, links or structured
 * data. Move it only for such a change. Google stops trusting dates that move
 * without one, so this is never the build date.
 */
const PAGES_REVISED = "2026-12-29";

interface Entry {
  /** Ends in "/", like the page's canonical link: without it the server redirects. */
  path: string;
  modified?: string;
  images?: string[];
}

const xml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Written by hand because this version of Next cannot list images. Each pack
 * names its photos, so they can be found in Google Images. Google ignores
 * "priority" and "changefreq", so they are left out.
 */
export function GET() {
  const entries: Entry[] = [
    ...[
      "/",
      "/shop/",
      "/bundles/",
      "/collections/",
      "/collections/best-sellers/",
      "/custom/",
      "/free-pack/",
      "/free-tools/",
      "/blog/",
      ...Object.values(TEXT_PAGES).map((page) => page.path),
    ].map((path) => ({ path })),
    ...COLLECTIONS.map((c) => ({ path: `/collections/${c.slug}/` })),
    ...TOOLS.filter((t) => t.live).map((t) => ({ path: `/free-tools/${t.slug}/` })),
    ...getAllProductsSync().map((p) => ({ path: `/shop/${p.slug}/`, images: p.images })),
    ...BLOG_POSTS.map((p) => ({
      path: `/blog/${p.slug}/`,
      modified: p.isoDate && p.isoDate > PAGES_REVISED ? p.isoDate : PAGES_REVISED,
      images: p.heroImage ? [p.heroImage] : [],
    })),
  ];

  const urls = entries.map(({ path, modified = PAGES_REVISED, images = [] }) =>
    [
      "<url>",
      `<loc>${xml(SITE.url + path)}</loc>`,
      `<lastmod>${modified}</lastmod>`,
      ...[...new Set(images)].map(
        (src) => `<image:image><image:loc>${xml(new URL(src, SITE.url).href)}</image:loc></image:image>`,
      ),
      "</url>",
    ].join("\n"),
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
