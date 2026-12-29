import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PackTile } from "@/components/commerce/PackTile";
import { Carousel } from "@/components/ui/Carousel";
import { SITE_SALE_PERCENT } from "@/data/site";
import { megaBundles } from "@/lib/bundles";

/** Home page row of the ready-made bundles. */
export function BundleOffers() {
  return (
    <section id="bundles" className="section-pad">
      <div className="container-page">
        <Carousel
          label="Bundle offers"
          heading={
            <>
              <h2 className="title-pop text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-heading">
                Save {SITE_SALE_PERCENT}% <span className="gradient-text">all year</span>
              </h2>
              <p className="mt-3 max-w-xl text-base text-body md:text-lg">
                Every pack you buy here is {SITE_SALE_PERCENT}% off its regular price. These hold
                five packs each.
              </p>
              <Link
                href="/bundles"
                className="mt-4 inline-flex items-center gap-2 text-base font-bold text-lavender hover:text-burgundy"
              >
                Build your bundle <ArrowRight size={16} aria-hidden />
              </Link>
            </>
          }
        >
          {megaBundles().map((pack) => (
            <li key={pack.slug} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[calc((100%-3.75rem)/4)]">
              <PackTile pack={pack} />
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
