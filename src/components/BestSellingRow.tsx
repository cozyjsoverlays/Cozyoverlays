import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PackTile } from "@/components/commerce/PackTile";
import { Carousel } from "@/components/ui/Carousel";
import { Underlined } from "@/components/ui/Underlined";
import { bestSellers } from "@/lib/best-sellers";

/** Home page row of the packs buyers reviewed most. */
export function BestSellingRow() {
  return (
    <section id="best-sellers" className="section-pad">
      <div className="container-page">
        <Carousel
          label="Best-selling packs"
          heading={
            <>
              <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-heading">
                Best-selling <Underlined>packs</Underlined>
              </h2>
              <Link
                href="/collections/best-sellers"
                className="mt-6 inline-flex items-center gap-2 text-base font-bold text-lavender hover:text-burgundy"
              >
                See all best sellers <ArrowRight size={16} aria-hidden />
              </Link>
            </>
          }
        >
          {bestSellers(12).map((pack) => (
            <li
              key={pack.slug}
              className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[calc((100%-3.75rem)/4)]"
            >
              <PackTile pack={pack} />
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
