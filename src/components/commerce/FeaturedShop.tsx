import { getAllProducts } from "@/lib/products";
import { withRating } from "@/lib/reviews";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_SALE_PERCENT } from "@/data/site";

export async function FeaturedShop() {
  // The homepage shows the whole shop - filterable, revealed via "Load more".
  const products = (await getAllProducts()).map(withRating);

  return (
    <section id="shop" className="section-pad">
      <div className="container-page">
        <SectionHeading
          eyebrow="Shop"
          title={
            <>
              Cozy packs your{" "}
              <span className="gradient-text">chat will love</span>
            </>
          }
          subtitle={`Screens, alerts, panels & emotes for Twitch, YouTube & Kick. Pay here with PayPal at ${SITE_SALE_PERCENT}% off, or buy on Etsy.`}
        />

        <div className="mt-10">
          <ProductGrid products={products} showFilters={false} pageSize={24} />
        </div>
      </div>
    </section>
  );
}
