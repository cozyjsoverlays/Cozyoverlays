import { SITE } from "@/data/site";

export const dynamic = "force-static";

/**
 * Written by hand because Next's own robots file has no Content-Signal. That
 * line says what the text may be used for: search results yes, training AI
 * models no. It is a request that well-behaved crawlers follow, not a lock.
 */
export function GET() {
  return new Response(
    `User-Agent: *
Content-Signal: search=yes, ai-train=no
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /cart
Disallow: /checkout

Host: ${SITE.url}
Sitemap: ${SITE.url}/sitemap.xml
`,
    { headers: { "Content-Type": "text/plain" } },
  );
}
