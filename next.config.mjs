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
  images: {
    unoptimized: true, // required for static export; serves images as-is
    remotePatterns: [
      { protocol: "https", hostname: "i.etsystatic.com" },
      { protocol: "https", hostname: "v.etsystatic.com" },
    ],
  },
};

export default nextConfig;
