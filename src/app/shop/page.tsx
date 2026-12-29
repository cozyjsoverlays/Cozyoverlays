import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MarketplaceBrowser } from "@/components/commerce/MarketplaceBrowser";
import { buildMarketData } from "@/lib/marketplace";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { metaTitle } from "@/lib/meta";
import { getAllProducts, getCatalogPacks } from "@/lib/products";
import { COLLECTIONS, packsInCollection } from "@/data/collections";
import { SITE_SALE_PERCENT } from "@/data/site";

export const metadata: Metadata = {
  title: metaTitle("OBS Overlays & Stream Overlay Packages"),
  description:
    `Shop cozy animated OBS overlays and stream overlay packages for Twitch, YouTube, Kick & TikTok. ${SITE_SALE_PERCENT}% off every pack you buy here with PayPal, or buy on Etsy.`,
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getAllProducts();
  // Facets are computed at build time so filtering stays instant in the browser.
  const market = buildMarketData(products);

  // Collection pages were only reachable from each other, so neither shoppers
  // nor crawlers could find them. Link the biggest ones here and send the rest
  // to /collections - all 36 chips pushed the marketplace itself below the fold.
  const packs = getCatalogPacks();
  const allCollections = COLLECTIONS.map((c) => ({
    ...c,
    count: packsInCollection(packs, c).length,
  })).filter((c) => c.count > 0);
  const collections = [...allCollections].sort((a, b) => b.count - a.count).slice(0, 10);

  return (
    <>
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-8 pt-36 md:pt-44">
          <AuroraBackground />
          <div className="container-page text-center">
            <Reveal>
              <Breadcrumbs center trail={[{ name: "Shop", path: "/shop/" }]} />
              <h1 className="title-pop mt-4 text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-tight text-heading">
                Cozy stream overlays,{" "}
                <span className="gradient-text">one click away</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-body">
                Fully animated screens, alerts, panels &amp; emotes for Twitch,
                YouTube &amp; Kick. Pay here with PayPal at {SITE_SALE_PERCENT}% off, or buy on
                Etsy.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pt-2">
          <div className="container-page">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted">
                Shop by collection
              </h2>
              <Link
                href="/collections"
                className="text-xs font-bold text-lavender transition-colors hover:text-burgundy"
              >
                All {allCollections.length} collections
              </Link>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              <li>
                <Link
                  href="/bundles"
                  className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-bold text-on-primary"
                >
                  Bundles
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/best-sellers"
                  className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-bold text-on-primary"
                >
                  Best sellers
                </Link>
              </li>
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-surface-2 px-4 py-2 text-sm font-medium text-body transition-colors hover:border-lavender/40 hover:text-heading"
                  >
                    {c.name}
                    <span className="text-xs text-muted">{c.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-pad pt-8">
          <div className="container-page">
            <MarketplaceBrowser data={market} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
