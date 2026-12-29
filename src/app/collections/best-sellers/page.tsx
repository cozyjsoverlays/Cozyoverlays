import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Home } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BestSellerGrid } from "@/components/commerce/BestSellerGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { COLLECTIONS } from "@/data/collections";
import { SITE, THEME } from "@/data/site";
import { bestSellers } from "@/lib/best-sellers";
import { metaTitle } from "@/lib/meta";

const PACKS = bestSellers(24);
const URL = `${SITE.url}/collections/best-sellers/`;
const DESCRIPTION =
  "The animated Twitch, YouTube and Kick overlay packs with the most buyer reviews on Etsy. See the ratings, watch the previews, download instantly.";
const IMAGES = [{ url: PACKS[0].image, alt: PACKS[0].name }];

export const metadata: Metadata = {
  title: metaTitle("Best Selling Twitch Overlays"),
  description: DESCRIPTION,
  keywords: [
    "best twitch overlays",
    "best selling twitch overlays",
    "popular stream overlays",
    "best animated twitch overlay",
  ],
  alternates: { canonical: "/collections/best-sellers" },
  openGraph: {
    type: "website",
    title: "Best Sellers · CozyOverlays",
    description: DESCRIPTION,
    url: URL,
    images: IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Sellers · CozyOverlays",
    description: DESCRIPTION,
    images: IMAGES,
  },
};

const pageLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Best Sellers",
  description: DESCRIPTION,
  url: URL,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PACKS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE.url}/shop/${p.slug}/`,
    })),
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
    { "@type": "ListItem", position: 2, name: "Collections", item: `${SITE.url}/collections/` },
    { "@type": "ListItem", position: 3, name: "Best Sellers", item: URL },
  ],
};

export default function BestSellersPage() {
  return (
    <>
      <JsonLd data={pageLd} />
      <JsonLd data={breadcrumbLd} />
      <Nav />
      <main className="pt-20">
        {/* A night picture in both modes, so it takes the dark palette. */}
        <section
          data-theme={THEME.startsWith("aurora") ? "aurora" : undefined}
          className="relative isolate overflow-hidden bg-paper pb-20 pt-14 md:pb-28 md:pt-24"
        >
          <Image
            src="/banners/best-sellers.jpg"
            alt=""
            fill
            priority
            className="-z-10 object-cover object-[60%_35%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-paper/85 via-paper/45 to-paper/5"
          />
          <div className="container-page">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-3 text-sm font-semibold text-ink">
                <li>
                  <Link href="/" aria-label="Home" className="block hover:text-pink">
                    <Home size={18} aria-hidden />
                  </Link>
                </li>
                <li aria-hidden className="text-body">/</li>
                <li>
                  <Link href="/collections" className="hover:text-pink">
                    Collections
                  </Link>
                </li>
                <li aria-hidden className="text-body">/</li>
                <li aria-current="page">Best Sellers</li>
              </ol>
            </nav>
            <h1 className="mt-4 text-[clamp(2.8rem,8vw,5.5rem)] font-extrabold leading-none text-heading">
              Best Sellers
            </h1>
            <p className="mt-4 max-w-md text-base text-ink md:text-lg">
              The {PACKS.length} packs with the most buyer reviews on Etsy.
            </p>
          </div>
        </section>

        {/* The page slides over the picture with rounded corners. */}
        <section className="relative z-10 -mt-8 rounded-t-[2rem] bg-paper pb-10 pt-8 md:pt-12">
          <div className="container-page">
            <BestSellerGrid packs={PACKS} />
          </div>
        </section>

        <section className="container-page pb-20 pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">
              Browse by theme
            </h2>
            <Link
              href="/shop"
              className="text-xs font-bold text-lavender transition-colors hover:text-burgundy"
            >
              All packs
            </Link>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {COLLECTIONS.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/collections/${c.slug}`}
                  className="inline-block rounded-full border border-subtle bg-surface-2 px-4 py-2 text-sm font-medium text-body transition-colors hover:border-lavender/40 hover:text-heading"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
