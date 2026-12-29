import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Check, ArrowLeft, Shield, Mail, Download } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import {
  KeepBrowsing,
  type BrowseGroup,
} from "@/components/commerce/KeepBrowsing";
import { AddToCartButtons } from "@/components/commerce/AddToCartButtons";
import { PackReviews } from "@/components/commerce/PackReviews";
import { SitePrice } from "@/components/commerce/SitePrice";
import { StarRating } from "@/components/commerce/StarRating";
import { VariantSwatches } from "@/components/commerce/VariantSwatches";
import {
  getProductBySlug,
  getAllProducts,
  getCatalogPacks,
  toCardProduct,
  type ProductDTO,
} from "@/lib/products";
import { COLLECTIONS, packsInCollection } from "@/data/collections";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { reviewsForPack } from "@/lib/reviews";
import { formatCents } from "@/lib/money";
import { percentOff } from "@/lib/site-price";
import { packsInBundle } from "@/lib/bundles";
import { familyOf } from "@/data/families";
import { COMPATIBILITY, LINKS, SITE } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { ShareButton } from "@/components/commerce/ShareButton";
import { packKeywords } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";
import { MAX_DESCRIPTION, clip, metaTitle, packShortName, packTitles } from "@/lib/meta";

const TITLES = packTitles(getCatalogPacks());

// Prerender every product page as static HTML at build time (great for SEO and
// crawl coverage). The catalog is static data, so no database is needed.
export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Pack not found" };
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

const INCLUDED = [
  "Transparent .WEBM animated files",
  "Static .PNG versions included",
  "Sized for Twitch, YouTube, Kick & TikTok",
  "Paid here: files by email. On Etsy: instant download",
];

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const all = (await getAllProducts()).map(toCardProduct);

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
  const take = (candidates: ProductDTO[], n: number) => {
    const out: ProductDTO[] = [];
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
        6,
      ),
    },
    homeCollection
      ? {
          id: "collection",
          title: homeCollection.name,
          href: `/collections/${homeCollection.slug}/`,
          products: take(
            all.filter((p) => collectionSlugs.has(p.slug)),
            6,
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
        6,
      ),
    },
  ].filter((g): g is BrowseGroup => g !== null && g.products.length > 0);

  const reviews = reviewsForPack(product.slug, product.category);

  const canonical = `${SITE.url}/shop/${product.slug}/`;
  const saleOff = percentOff(product);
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
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE.url}/shop/` },
      { "@type": "ListItem", position: 3, name: product.name, item: canonical },
    ],
  };

  return (
    <>
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbLd} />
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-12 pt-32 md:pt-40">
          <AuroraBackground />
          <div className="container-page">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-lavender transition-colors hover:text-burgundy"
            >
              <ArrowLeft size={15} /> Back to shop
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
              {/* Gallery */}
              <div>
                <ProductGallery product={product} />
              </div>

              {/* Details */}
              <div>
                <span className="flex flex-wrap items-center gap-2">
                  {product.bestseller && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-lavender px-3 py-1 text-xs font-bold text-paper shadow-ink-sm">
                      ★ Bestseller
                    </span>
                  )}
                  {product.isNew && (
                    <span className="rounded-full bg-pink px-3 py-1 text-xs font-bold text-paper">
                      ✦ New
                    </span>
                  )}
                  {saleOff !== null && (
                    <span className="rounded-full bg-warm px-3 py-1 text-xs font-bold text-paper">
                      Save {saleOff}%
                    </span>
                  )}
                </span>
                <h1 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold leading-tight text-heading">
                  {product.name}
                </h1>
                <a
                  href="#reviews"
                  className="mt-3 inline-flex flex-wrap items-center gap-2 text-sm text-muted transition-colors hover:text-heading"
                >
                  <StarRating
                    value={reviews.average ?? Number(REVIEW_SUMMARY.average)}
                  />
                  <span className="font-bold text-heading">
                    {reviews.average?.toFixed(1) ?? REVIEW_SUMMARY.average}
                  </span>
                  {reviews.average !== null
                    ? `${reviews.own.length} ${reviews.own.length === 1 ? "review" : "reviews"}`
                    : `shop rating · ${REVIEW_SUMMARY.count} reviews on Etsy`}
                </a>
                <p className="mt-4 text-lg text-body">{product.description}</p>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <SitePrice pack={product} className="text-3xl" />
                  <span className="text-sm text-muted">
                    when you buy here, paid once. Etsy sets its own price.
                  </span>
                </div>

                {family && (
                  <div className="mt-6">
                    <VariantSwatches slug={product.slug} size="page" />
                  </div>
                )}

                <div className="mt-6 flex items-start gap-2">
                  <div className="flex-1">
                    <AddToCartButtons
                      pack={{
                        slug: product.slug,
                        name: product.name,
                        image: product.image,
                        currency: product.currency,
                        sitePriceCents: product.sitePriceCents,
                        regularCents: product.regularCents,
                        etsyUrl: product.etsyUrl,
                      }}
                      variant="detail"
                    />
                  </div>
                  <WishlistButton
                    slug={product.slug}
                    name={product.name}
                    variant="inline"
                  />
                  <ShareButton
                    slug={product.slug}
                    name={product.name}
                    image={product.image}
                  />
                </div>

                {bundle && (
                  <Link
                    href={`/shop/${bundle.slug}`}
                    className="mt-6 flex items-center gap-4 rounded-2xl border border-subtle bg-surface p-3 transition-colors hover:border-lavender"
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

                {/* Trust row */}
                <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={14} className="text-burgundy" /> Files by email, or instant on Etsy
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Shield size={14} className="text-burgundy" /> Secure PayPal checkout
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Download size={14} className="text-burgundy" /> .WEBM + .PNG
                  </span>
                </div>

                {/* What's included */}
                <div className="mt-8 glass rounded-2xl p-6">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-heading">
                    What&apos;s included
                  </h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {[...product.features, ...INCLUDED].map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-body"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lavender/15 text-ink">
                          <Check size={12} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Compatibility */}
                <div className="mt-6">
                  <h2 className="text-xs font-bold uppercase tracking-wide text-muted">
                    Works with
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {COMPATIBILITY.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-subtle bg-surface/60 px-3 py-1.5 text-xs font-medium text-body"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Delivery, setup & license */}
                <div className="mt-6 flex flex-col gap-2">
                  <details className="group rounded-2xl border border-subtle bg-surface/40 p-4 open:bg-surface/60">
                    <summary className="cursor-pointer list-none text-sm font-bold text-heading">
                      📦 How delivery works
                    </summary>
                    <p className="mt-3 text-sm text-body">
                      Nothing physical ships. Pay here with PayPal and we email
                      the download link to your PayPal address, usually within a
                      few hours. Buy on Etsy and the download is instant. Either
                      way you get a PDF with a direct link to a Google Drive
                      folder with the complete package (animated
                      .WEBM with transparency, plus .PNG versions), ready to
                      drop into OBS, Streamlabs or StreamElements.
                    </p>
                  </details>
                  <details className="group rounded-2xl border border-subtle bg-surface/40 p-4 open:bg-surface/60">
                    <summary className="cursor-pointer list-none text-sm font-bold text-heading">
                      📜 License &amp; refunds
                    </summary>
                    <p className="mt-3 text-sm text-body">
                      Licensed for personal use on your own channels - resale or
                      redistribution isn&apos;t allowed. Because these are
                      digital products, orders can&apos;t be refunded, but
                      we&apos;ll always help fix any issue - message us and
                      we&apos;ll make it right. Small tweak requests are often
                      free.
                    </p>
                  </details>
                </div>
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

            {/* Full listing description, exactly as written on Etsy */}
            {product.details && (
              <div className="mt-14 max-w-3xl">
                <h2 className="text-xl font-extrabold text-heading">
                  About this pack
                </h2>
                {/* The exact Etsy title, visible, so a shopper who searches
                    for it finds this page and can see it is the same pack. */}
                {product.title !== product.name && (
                  <p className="mt-3 text-sm text-muted">
                    Listed on Etsy as: {product.title}
                  </p>
                )}
                <div className="mt-5 flex flex-col gap-3">
                  {product.details
                    .split("\n")
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line, i) => {
                      const isBullet = /^[✅✔•\-*]/.test(line);
                      const isHeading =
                        !isBullet &&
                        line.length < 60 &&
                        /^[A-Z0-9][^a-z]*$|includes|package|what will you get/i.test(line);
                      if (isBullet) {
                        return (
                          <p
                            key={i}
                            className="flex items-start gap-2 pl-1 text-sm text-body"
                          >
                            <Check
                              size={16}
                              className="mt-[3px] shrink-0 text-lavender"
                              aria-hidden
                            />
                            <span>{line.replace(/^[✅✔•\-*]\s*/, "")}</span>
                          </p>
                        );
                      }
                      if (isHeading) {
                        return (
                          <h3
                            key={i}
                            className="mt-4 text-sm font-bold uppercase tracking-wide text-lavender"
                          >
                            {line}
                          </h3>
                        );
                      }
                      return (
                        <p key={i} className="text-sm leading-relaxed text-body">
                          {line}
                        </p>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Etsy listing tags - the shop's own keywords */}
            {product.tags.length > 0 && (
              <div className="mt-10 max-w-3xl">
                <h2 className="text-xs font-bold uppercase tracking-wide text-muted">
                  Tags
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-subtle bg-surface/60 px-3 py-1.5 text-xs text-body"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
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
      <Footer />
    </>
  );
}
