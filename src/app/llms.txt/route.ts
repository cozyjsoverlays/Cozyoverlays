import { BLOG_GROUPS } from "@/data/blog-answers";
import { getPost } from "@/data/blog";
import { COLLECTIONS } from "@/data/collections";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { CONTACT_EMAIL, SITE, SITE_SALE_PERCENT } from "@/data/site";
import { postLine } from "@/lib/agent/markdown";
import { MCP_PATH } from "@/lib/agent/tools";
import { getCatalogPacks } from "@/lib/products";
import { TOOLS } from "@/lib/tools-config";

export const dynamic = "force-static";

/** A short map of the site for AI assistants (llmstxt.org). */
export function GET() {
  const item = (name: string, path: string, text: string) => `- [${name}](${SITE.url}${path}): ${text}`;
  // The best known guide of each topic.
  const guides = BLOG_GROUPS.flatMap(([first]) => getPost(first) ?? []);

  return new Response(
    `# ${SITE.name}

> The shop of ${SITE.shop}, an independent studio that draws animated stream overlay packs: screens, alerts, panels, emotes and badges for Twitch, YouTube, Kick and TikTok.

- ${getCatalogPacks().length} packs. Most are ${SITE_SALE_PERCENT}% off their regular price on this site.
- Paid with PayPal here, the files come by email, usually within a few hours. On Etsy the download is instant.
- Animated files are transparent .WEBM, still ones are .PNG. They work in OBS Studio, Streamlabs and StreamElements.
- ${REVIEW_SUMMARY.average} of 5 stars from ${REVIEW_SUMMARY.count} Etsy reviews.

Shop, collection, blog and information pages are also available as Markdown: request the page with the header \`Accept: text/markdown\`, or see ${SITE.url}/md/index.md. A read-only MCP server is at ${SITE.url}${MCP_PATH}.

## Shop

${[
  item("All packs", "/shop/", "the whole catalog with prices"),
  item("Best sellers", "/collections/best-sellers/", "the packs with the most buyer reviews"),
  item("Bundles", "/bundles/", "several packs of one design together"),
  item("Custom packs", "/custom/", "a pack drawn around your own character"),
].join("\n")}

## Themes

${COLLECTIONS.filter((c) => c.slug !== "custom")
  .map((c) => item(c.name, `/collections/${c.slug}/`, c.blurb))
  .join("\n")}

## Guides

${guides.map((p) => `- ${postLine(p)}`).join("\n")}
- [All guides](${SITE.url}/blog/)

## Free tools

${TOOLS.filter((t) => t.live)
  .map((t) => item(t.name, `/free-tools/${t.slug}/`, t.blurb))
  .join("\n")}

## About

${[
  item("About", "/about/", "who draws the packs and how buying works"),
  item("Contact", "/contact/", CONTACT_EMAIL),
  item("Refund policy", "/refund-policy/", "digital files, technical problems, double payments"),
  item("Terms", "/terms/", "what you may do with a pack"),
  item("Privacy", "/privacy/", "what is stored and why"),
].join("\n")}

## Optional

- [Sitemap](${SITE.url}/sitemap.xml)
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
