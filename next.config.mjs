import { readFileSync } from "node:fs";

/** A list from src/data. Losing it must not stop a deploy: the pages at the
 *  old addresses still send people on without it. */
const data = (file) => {
  try {
    return JSON.parse(readFileSync(new URL(`./src/data/${file}`, import.meta.url), "utf8"));
  } catch (error) {
    console.warn(`No redirects from ${file}: ${error.message}`);
    return {};
  }
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → a plain ./out folder of HTML/CSS/JS. No Node/Next runtime
  // needed at serve time, which makes deploying on Hostinger reliable. The site
  // is a static catalog that sells on Etsy, so no server features are required.
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  // Old addresses, so links and search results that still use them keep working.
  // A plain file host ignores this; there the pages themselves send people on.
  async redirects() {
    const packs = Object.entries(data("moved-packs.json")).map(([from, to]) => ({
      source: `/shop/${from}`,
      destination: `/shop/${to}/`,
      permanent: true,
    }));
    const tools = Object.entries(data("moved-tools.json")).map(([from, { to }]) => ({
      source: `/free-tools/${from}`,
      destination: to,
      permanent: true,
    }));
    return [...packs, ...tools];
  },
  // The next two are for AI assistants and are also only for the live host.
  // The home page names its machine-readable versions (RFC 8288).
  async headers() {
    const links = [
      '</llms.txt>; rel="describedby"; type="text/plain"',
      '</md/index.md>; rel="alternate"; type="text/markdown"',
      '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
    ];
    return [{ source: "/", headers: [{ key: "Link", value: links.join(", ") }] }];
  },
  // A program that asks for text/markdown gets the page's text (src/app/md).
  // Browsers never ask for it. "q=0.x" means it would rather have the page.
  async rewrites() {
    const has = [
      { type: "header", key: "accept", value: ".*text/markdown(?!\\s*;\\s*q=0).*" },
    ];
    return {
      beforeFiles: [
        { source: "/", destination: "/md/index.md", has },
        {
          source: "/:page(about|contact|shop|collections|blog|refund-policy|terms|privacy)",
          destination: "/md/:page.md",
          has,
        },
        {
          source: "/:section(shop|collections|blog)/:slug",
          destination: "/md/:section/:slug.md",
          has,
        },
      ],
    };
  },
  images: {
    unoptimized: true, // required for static export; serves images as-is
    remotePatterns: [
      { protocol: "https", hostname: "i.etsystatic.com" },
      { protocol: "https", hostname: "v.etsystatic.com" },
    ],
  },
};

export default nextConfig;
