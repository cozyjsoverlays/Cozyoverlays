"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, Star } from "lucide-react";
import type { RatedProduct } from "@/lib/reviews";
import { TileButtons } from "@/components/commerce/BuyButtons";
import { SitePrice } from "@/components/commerce/SitePrice";
import { VariantSwatches } from "@/components/commerce/VariantSwatches";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { useHoverPreview } from "@/components/commerce/useHoverPreview";
import { SITE } from "@/data/site";
import { etsyImage } from "@/lib/etsy-image";
import { packGalleryAlt } from "@/lib/seo";
import { percentOff } from "@/lib/site-price";
import { useQuickView } from "@/store/quick-view";

interface PackTileProps {
  pack: RatedProduct;
  /** Other characters or colours of the same design, this pack included. */
  options?: RatedProduct[];
  eager?: boolean;
  /** Buy buttons on the card itself, where people fill a bundle quickly. */
  buttons?: boolean;
}

/** The product card of the whole site. */
export function PackTile({ pack: lead, options = [], eager = false, buttons = false }: PackTileProps) {
  const [picked, setPicked] = useState<string | null>(null);
  // A new filter can bring another version to the front.
  useEffect(() => setPicked(null), [lead.slug]);
  const pack = options.find((o) => o.slug === picked) ?? lead;
  const openQuickView = useQuickView((s) => s.open);

  const { hover, frame, primed, photos, canFlip, videoRef, onMouseEnter, onMouseLeave } =
    useHoverPreview(pack);
  const off = percentOff(pack);
  const quickLabel = options.length > 0 ? "Choose options" : "Quick view";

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
        {(pack.rating !== null || pack.isNew) && (
          <span className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-bold text-heading backdrop-blur sm:right-4 sm:top-4 sm:px-3 sm:text-sm">
            {pack.rating !== null ? (
              <>
                <Star size={14} className="fill-pink text-pink" aria-hidden />
                <span className="sr-only">Rated </span>
                {pack.rating.toFixed(1)}
              </>
            ) : (
              "New"
            )}
          </span>
        )}

        {/* With a mouse it waits for the pointer; on a touch screen it stays. */}
        <button
          type="button"
          onClick={() => openQuickView(pack, options)}
          aria-label={`${quickLabel}: ${pack.name}`}
          className="preview-control absolute bottom-2.5 right-2.5 z-20 inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-heading text-sm font-bold text-paper hover:bg-primary hover:text-on-primary sm:bottom-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:px-6"
        >
          <Eye size={18} className="sm:hidden" aria-hidden />
          <span className="hidden whitespace-nowrap sm:inline">{quickLabel}</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex min-h-9 items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{SITE.shop}</p>
          <span className="relative z-20 -mr-1.5">
            <WishlistButton slug={pack.slug} name={pack.name} />
          </span>
        </div>
        <div className="mt-1 flex flex-col gap-x-4 gap-y-1.5 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="line-clamp-3 min-w-0 font-sans text-sm font-semibold normal-case leading-snug text-heading sm:text-base">
            {pack.name}
          </h3>
          <SitePrice pack={pack} stacked className="text-lg leading-tight" />
        </div>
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
        {buttons && (
          <div className="relative z-20 mt-auto pt-4">
            <TileButtons pack={pack} />
          </div>
        )}
      </div>
    </article>
  );
}
