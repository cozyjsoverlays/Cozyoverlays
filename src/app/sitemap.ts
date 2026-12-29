import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { BLOG_POSTS } from "@/data/blog";
import { getCatalogPacks } from "@/lib/products";
import { TOOLS } from "@/lib/tools-config";
import { COLLECTIONS } from "@/data/collections";

/**
 * Every address ends in "/", like the page's own canonical link: the version
 * without it answers with a redirect. There is no lastmod except where a real
 * date exists - stamping the build time on all pages teaches Google to ignore
 * the field.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/shop/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/bundles/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/collections/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE.url}/custom/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/free-pack/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/free-tools/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/blog/`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE.url}/refund-policy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const collections: MetadataRoute.Sitemap = [
    { slug: "best-sellers" },
    ...COLLECTIONS,
  ].map((c) => ({
    url: `${SITE.url}/collections/${c.slug}/`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const tools: MetadataRoute.Sitemap = TOOLS.filter((t) => t.live).map((t) => ({
    url: `${SITE.url}/free-tools/${t.slug}/`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const products: MetadataRoute.Sitemap = getCatalogPacks().map((p) => ({
    url: `${SITE.url}/shop/${p.slug}/`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const posts: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}/`,
    ...(post.isoDate ? { lastModified: post.isoDate } : {}),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...collections, ...tools, ...products, ...posts];
}
