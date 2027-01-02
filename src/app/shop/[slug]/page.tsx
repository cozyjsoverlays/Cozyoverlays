import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { BadgeCheck, Mail, ShieldCheck } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Moved } from "@/components/Moved";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import {
  KeepBrowsing,
  type BrowseGroup,
} from "@/components/commerce/KeepBrowsing";
import { BuyButtons } from "@/components/commerce/BuyButtons";
import { PackReviews } from "@/components/commerce/PackReviews";
import { PackTitle } from "@/components/commerce/PackTitle";
import { PairsWellWith } from "@/components/commerce/PairsWellWith";
import { ProductDetails } from "@/components/commerce/ProductDetails";
import { ShareRow } from "@/components/commerce/ShareRow";
import { StickyBuy } from "@/components/commerce/StickyBuy";
import { VariantSwatches } from "@/components/commerce/VariantSwatches";
import {
  getProductBySlug,
  getAllProducts,
  getCatalogPacks,
  movedPack,
  movedSlugs,
} from "@/lib/products";
import { COLLECTIONS, mainCollection, packsInCollection } from "@/data/collections";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { pairsFor } from "@/lib/pairs";
import { reviewsForPack, withRating, type RatedProduct } from "@/lib/reviews";
import { formatCents } from "@/lib/money";
import { packsInBundle } from "@/lib/bundles";
import { familyOf } from "@/data/families";
import { LINKS, SITE } from "@/data/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { packKeywords } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";
import { MAX_DESCRIPTION, clip, metaTitle, packShortName, packTitles } from "@/lib/meta";

const TITLES = packTitles(getCatalogPacks());

// Prerender every product page as static HTML at build time (great for SEO and
// crawl coverage). The catalog is static data, so no database is needed.
export async function generateStaticParams() {
  const products = await getAllProducts();
  // Old addresses get a page too: it only sends the visitor on.
  return [...products.map((p) => p.slug), ...movedSlugs()].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    const moved = movedPack(params.slug);
    if (moved) return { title: "This page has moved", alternates: { canonical: `/shop/${moved}` } };
    return { title: "Pack not found" };
  }
  // Short enough to show in full in a search result. The full Etsy listing
  // title is on the page itself, under "About this pack".
  const title = TITLES.get(product.slug) ?? product.name;
  const description = clip(product.description, MAX_DESCRIPTION);
  return {
    title: metaTitle(title),
    description,
    // The shop's own Etsy tags first (most accurate), then the search phrases
    // people actually type for this subject in both word orders.
    keywords: [
      ...product.tags,
      ...packKeywords(product.name, product.category),
    ].filter((v, i, a) => a.indexOf(v) === i),
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE.url}/shop/${product.slug}/`,
      images: product.images.slice(0, 4).map((url) => ({ url, alt: product.name })),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image],
    },
  };
}

/** Said next to the buy buttons, where people hesitate. */
const REASSURANCE = [
  { icon: Mail, text: "Files by email after PayPal, instant download on Etsy" },
  { icon: BadgeCheck, text: "Paid once, no subscription" },
  { icon: ShieldCheck, text: "Secure PayPal checkout" },
];

/** The same for a pack that only Etsy sells. */
const REASSURANCE_ETSY = [
  { icon: Mail, text: "Sold and delivered on Etsy" },
  { icon: BadgeCheck, text: "Paid once, no subscription" },
];

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    const moved = movedPack(params.slug);
    const now = moved && (await getProductBySlug(moved));
    if (now) return <Moved to={`/shop/${now.slug}/`} name={now.name} />;
    notFound();
  }

  const all = (await getAllProducts()).map(withRating);
  const rated = withRating(product);

  // Every collection this pack belongs to. These links are what makes the
  // collection pages findable: without them each theme page is an island with
  // nothing pointing into it.
  const packs = getCatalogPacks();
  const inCollections = COLLECTIONS.filter((c) =>
    packsInCollection(packs, c).some((p) => p.slug === product.slug),
  );

  // Other packs to carry the reader onward, in widening circles: the
  // collection this pack sits in, then its theme, then the shop at large.
  // Each pack appears once - `take` remembers what earlier groups used -
  // and every one of these is a real link in the HTML, which is also what
  // stops the deeper catalogue from being reachable by sitemap alone.
  // Versions of one design count as one: they link to each other already.
  const design = (slug: string) => familyOf(slug)?.id ?? slug;
  const used = new Set<string>([design(product.slug)]);
  const take = (candidates: RatedProduct[], n: number) => {
    const out: RatedProduct[] = [];
    for (const p of candidates) {
      if (out.length >= n) break;
      if (used.has(design(p.slug))) continue;
      used.add(design(p.slug));
      out.push(p);
    }
    return out;
  };

  const homeCollection = inCollections[0] ?? null;
  const collectionSlugs = new Set(
    homeCollection
      ? packsInCollection(packs, homeCollection).map((p) => p.slug)
      : [],
  );

  // What a bundle holds, and the bundle a single pack is also sold in.
  const inside = packsInBundle(product.slug);
  const insideCents = inside.reduce((sum, p) => sum + p.sitePriceCents, 0);
  const family = familyOf(product.slug);
  const bundle = all.find((p) => p.slug === family?.bundle) ?? null;
  const bundled = bundle ? packsInBundle(bundle.slug) : [];

  const browseGroups: BrowseGroup[] = [
    {
      id: "theme",
      title: `More ${product.category} packs`,
      products: take(
        all.filter((p) => p.category === product.category),
        4,
      ),
    },
    homeCollection
      ? {
          id: "collection",
          title: homeCollection.name,
          href: `/collections/${homeCollection.slug}/`,
          products: take(
            all.filter((p) => collectionSlugs.has(p.slug)),
            4,
          ),
        }
      : null,
    {
      id: "shop",
      title: "Fresh from the shop",
      href: "/shop/",
      products: take(
        [...all].sort(
          (a, b) =>
            Number(b.isNew) - Number(a.isNew) ||
            Number(b.bestseller) - Number(a.bestseller),
        ),
        4,
      ),
    },
  ].filter((g): g is BrowseGroup => g !== null && g.products.length > 0);

  const reviews = reviewsForPack(product.slug, product.category);

  const canonical = `${SITE.url}/shop/${product.slug}/`;
  // No rating here: Google does not accept ratings taken from another site.
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.slug,
    description: product.details || product.description,
    image: product.images,
    brand: { "@type": "Brand", name: SITE.shop },
    category: product.category,
    ...(product.tags.length ? { keywords: product.tags.join(", ") } : {}),
    offers: {
      "@type": "Offer",
      // The price is the one charged here, so the offer is this page.
      url: canonical,
      priceCurrency: product.currency || "USD",
      price: (product.sitePriceCents / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: SITE.name },
    },
  };
  const theme = mainCollection(inCollections);

  return (
    <>
      <JsonLd data={productLd} />
      <Nav />
      <main>
        <section className="relative isolate pb-12 pt-32 md:pt-40">
          <AuroraBackground />
          <div className="container-page">
            <Breadcrumbs
              trail={[
                { name: "Shop", path: "/shop/" },
                ...(theme ? [{ name: theme.name, path: `/collections/${theme.slug}/` }] : []),
                {
                  name: TITLES.get(product.slug) ?? product.name,
                  path: `/shop/${product.slug}/`,
                },
              ]}
            />

            <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
              <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                <ProductGallery product={product} />
              </div>

              <div className="flex min-w-0 flex-col gap-6">
                <PackTitle
                  pack={rated}
                  reviewsHref="#reviews"
                  heading={
                    <h1 className="text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-tight text-heading">
                      {product.name}
                    </h1>
                  }
                />
                <p className="text-base leading-relaxed text-body">{product.description}</p>

                {family && <VariantSwatches slug={product.slug} size="page" />}

                <div id="buy">
                  <BuyButtons
                    pack={{
                      slug: rated.slug,
                      name: product.name,
                      image: rated.image,
                      currency: rated.currency,
                      sitePriceCents: rated.sitePriceCents,
                      regularCents: rated.regularCents,
                      etsyUrl: rated.etsyUrl,
                      onSite: rated.onSite,
                    }}
                  />
                </div>

                <div className="flex items-center gap-3 border-t border-subtle pt-4">
                  <WishlistButton slug={product.slug} name={product.name} variant="inline" />
                  <div className="min-w-0 flex-1">
                    <ShareRow slug={product.slug} name={product.name} image={product.image} />
                  </div>
                </div>

                {bundle && (
                  <Link
                    href={`/shop/${bundle.slug}`}
                    className="flex items-center gap-4 rounded-2xl border border-subtle bg-surface p-3 transition-colors hover:border-lavender"
                  >
                    <Image
                      src={etsyImage(bundle.image, "thumb")}
                      alt=""
                      width={72}
                      height={72}
                      className="h-[72px] w-[72px] shrink-0 rounded-xl object-cover"
                    />
                    <span className="text-sm text-body">
                      <span className="block text-base font-bold text-heading">
                        Get all {bundled.length} {family?.name} packs for{" "}
                        {formatCents(bundle.sitePriceCents, bundle.currency)}
                      </span>
                      One by one they cost{" "}
                      {formatCents(
                        bundled.reduce((sum, p) => sum + p.sitePriceCents, 0),
                        bundle.currency,
                      )}
                      .
                    </span>
                  </Link>
                )}

                <PairsWellWith packs={pairsFor(product.slug, 2)} />

                <ul className="flex flex-col divide-y divide-[var(--border-subtle)] rounded-2xl bg-surface-2 px-5 py-1.5">
                  {(rated.onSite ? REASSURANCE : REASSURANCE_ETSY).map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3 py-3 text-sm text-heading">
                      <Icon size={18} strokeWidth={1.75} className="shrink-0 text-lavender" aria-hidden />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {inside.length > 0 && (
              <div className="mt-14">
                <h2 className="text-xl font-extrabold text-heading">
                  The {inside.length} packs inside
                </h2>
                <p className="mt-2 text-body">
                  Bought one by one here they cost {formatCents(insideCents, product.currency)}.
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
                  {inside.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/shop/${p.slug}`} className="group block">
                        <Image
                          src={etsyImage(p.image, "card")}
                          alt={p.name}
                          width={400}
                          height={400}
                          className="aspect-square w-full rounded-2xl object-cover"
                        />
                        <span className="mt-2 block text-sm font-semibold text-heading group-hover:text-lavender">
                          {packShortName(p.name)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        </section>

        <section className="border-t border-subtle py-14 md:py-20">
          <div className="container-page">
            <ProductDetails product={product} />
          </div>
        </section>

        {/* What buyers said on Etsy */}
        <section
          id="reviews"
          className="border-t border-subtle py-14"
        >
          <div className="container-page">
            <PackReviews
              own={reviews.own}
              average={reviews.average}
              others={reviews.others}
              etsyUrl={reviews.listingUrl ?? `${LINKS.etsy}/#reviews`}
              shop={REVIEW_SUMMARY}
            />
          </div>
        </section>

        {/* Collections this pack belongs to */}
        {inCollections.length > 0 && (
          <section className="container-page pb-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted">
              Browse more like this
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {inCollections.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="rounded-full border border-subtle bg-surface-2 px-4 py-2 text-sm font-medium text-body transition-colors hover:border-lavender/40 hover:text-heading"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Keep browsing */}
        <section className="section-pad border-t border-subtle pt-16">
          <div className="container-page">
            <KeepBrowsing groups={browseGroups} />
          </div>
        </section>
      </main>
      <StickyBuy
        watch="buy"
        pack={{
          slug: rated.slug,
          name: product.name,
          image: rated.image,
          currency: rated.currency,
          sitePriceCents: rated.sitePriceCents,
          regularCents: rated.regularCents,
          etsyUrl: rated.etsyUrl,
          onSite: rated.onSite,
        }}
      />
      <Footer />
    </>
  );
}
