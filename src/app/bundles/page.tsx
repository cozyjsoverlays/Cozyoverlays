import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BundleBuilder } from "@/components/commerce/BundleBuilder";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE, SITE_SALE_PERCENT } from "@/data/site";
import { bundlePacks, megaBundles } from "@/lib/bundles";
import { metaTitle } from "@/lib/meta";

const MEGAS = megaBundles();
const PACKS = bundlePacks();
const URL = `${SITE.url}/bundles/`;
const DESCRIPTION = `Build your own Twitch overlay bundle and save ${SITE_SALE_PERCENT}% on every animated pack, or take a mega bundle with five packs in one download.`;
const IMAGES = [{ url: MEGAS[0].image, alt: MEGAS[0].name }];

export const metadata: Metadata = {
  title: metaTitle("Twitch Overlay Bundles"),
  description: DESCRIPTION,
  keywords: [
    "twitch overlay bundle",
    "stream overlay bundle",
    "animated twitch overlay bundle",
    "overlay mega bundle",
  ],
  alternates: { canonical: "/bundles" },
  openGraph: {
    type: "website",
    title: "Overlay Bundles · CozyOverlays",
    description: DESCRIPTION,
    url: URL,
    images: IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Overlay Bundles · CozyOverlays",
    description: DESCRIPTION,
    images: IMAGES,
  },
};

const pageLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Overlay Bundles",
  description: DESCRIPTION,
  url: URL,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: MEGAS.map((p, i) => ({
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
    { "@type": "ListItem", position: 2, name: "Bundles", item: URL },
  ],
};

export default function BundlesPage() {
  return (
    <>
      <JsonLd data={pageLd} />
      <JsonLd data={breadcrumbLd} />
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-6 pt-32 md:pt-40">
          <AuroraBackground />
          <div className="container-page text-center">
            <h1 className="title-pop text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-tight text-heading">
              Bundle up, <span className="gradient-text">save {SITE_SALE_PERCENT}%</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-body">
              Every pack you buy here is {SITE_SALE_PERCENT}% off its regular price, all year.
            </p>
          </div>
        </section>
        <section className="pb-20 pt-8">
          <div className="container-page">
            <BundleBuilder megas={MEGAS} packs={PACKS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
