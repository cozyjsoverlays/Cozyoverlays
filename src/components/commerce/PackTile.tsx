"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { RatedProduct } from "@/lib/reviews";
import { AddToCartButtons } from "@/components/commerce/AddToCartButtons";
import { SitePrice } from "@/components/commerce/SitePrice";
import { VariantSwatches } from "@/components/commerce/VariantSwatches";
import { useHoverPreview } from "@/components/commerce/useHoverPreview";
import { SITE } from "@/data/site";
import { etsyImage } from "@/lib/etsy-image";
import { packGalleryAlt } from "@/lib/seo";
import { percentOff } from "@/lib/site-price";

interface PackTileProps {
  pack: RatedProduct;
  /** Other characters or colours of the same design, this pack included. */
  options?: RatedProduct[];
  eager?: boolean;
}

/** The compact card: best sellers, bundles and the offers row. */
export function PackTile({ pack: lead, options = [], eager = false }: PackTileProps) {
  const [picked, setPicked] = useState<string | null>(null);
  useEffect(() => setPicked(null), [lead.slug]);
  const pack = options.find((o) => o.slug === picked) ?? lead;

  const { hover, frame, primed, photos, canFlip, videoRef, onMouseEnter, onMouseLeave } =
    useHoverPreview(pack);
  const off = percentOff(pack);

  return (
    <article
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface-2"
    >
      {/* One link over the whole card; the buttons sit above it. */}
      <Link
        href={`/shop/${pack.slug}`}
        aria-label={`View ${pack.name}`}
        className="absolute inset-0 z-10 rounded-2xl"
      />

      <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
        {(primed ? photos : photos.slice(0, 1)).map((src, i) => (
          <Image
            key={src}
            src={etsyImage(src, "card")}
            alt={packGalleryAlt(pack.name, pack.category, i)}
            fill
            priority={eager && i === 0}
            className={`object-cover transition-opacity duration-500 ${
              i === (hover && canFlip ? frame : 0) ? "opacity-100" : "opacity-0"
            } ${hover && !canFlip && !pack.video ? "cover-tour" : ""}`}
          />
        ))}
        {pack.video && (
          <video
            ref={videoRef}
            src={pack.video}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Animated preview of ${pack.name}`}
            className={`absolute inset-0 h-full w-full bg-black object-contain transition-opacity duration-500 ${
              hover ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {off !== null && (
          <span className="absolute left-2.5 top-2.5 z-20 rounded-full bg-pink px-2.5 py-1 text-xs font-bold text-on-accent sm:left-4 sm:top-4 sm:px-3 sm:text-sm">
            Save {off}%
          </span>
        )}
        {pack.rating !== null && (
          <span className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-bold text-heading backdrop-blur sm:right-4 sm:top-4 sm:px-3 sm:text-sm">
            <Star size={14} className="fill-pink text-pink" aria-hidden />
            <span className="sr-only">Rated </span>
            {pack.rating.toFixed(1)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{SITE.shop}</p>
        <h3 className="mt-1.5 line-clamp-2 font-sans text-sm font-semibold normal-case leading-snug text-heading sm:text-lg">
          {pack.name}
        </h3>
        <SitePrice pack={pack} className="mt-1.5 text-lg sm:text-xl" />
        {pack.reviewCount > 0 && (
          <p className="mt-1 text-xs text-muted">
            {pack.reviewCount} {pack.reviewCount === 1 ? "review" : "reviews"} on Etsy
          </p>
        )}
        {options.length > 0 && (
          <div className="relative z-20 mt-3">
            <VariantSwatches slug={pack.slug} onPick={setPicked} />
          </div>
        )}
        <div className="relative z-20 mt-auto pt-4">
          <AddToCartButtons pack={pack} variant="compact" />
        </div>
      </div>
    </article>
  );
}
