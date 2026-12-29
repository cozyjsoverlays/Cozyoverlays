"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import type { BestSeller } from "@/lib/best-sellers";
import { useHoverPreview } from "@/components/commerce/useHoverPreview";
import { EtsyIcon } from "@/components/icons";
import { SITE } from "@/data/site";
import { etsyImage } from "@/lib/etsy-image";
import { formatCents } from "@/lib/money";
import { packGalleryAlt } from "@/lib/seo";

export function BestSellerCard({ pack, eager }: { pack: BestSeller; eager: boolean }) {
  const { hover, frame, primed, photos, canFlip, videoRef, onMouseEnter, onMouseLeave } =
    useHoverPreview(pack);

  const buy = (className: string) => (
    <a
      href={pack.etsyUrl ?? undefined}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buy ${pack.name} on Etsy`}
      className={`z-20 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary py-2.5 font-bold text-on-primary ${className}`}
    >
      <EtsyIcon className="h-4 w-4" /> Buy on Etsy
      <ArrowUpRight size={15} aria-hidden className="hidden sm:block" />
    </a>
  );

  return (
    <article
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface-2"
    >
      {/* One link over the whole card; the Etsy button sits above it. */}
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

        {pack.saleOff !== null && (
          <span className="absolute left-2.5 top-2.5 z-20 rounded-full bg-pink px-2.5 py-1 text-xs font-bold text-on-accent sm:left-4 sm:top-4 sm:px-3 sm:text-sm">
            Save {pack.saleOff}%
          </span>
        )}
        <span className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-bold text-heading backdrop-blur sm:right-4 sm:top-4 sm:px-3 sm:text-sm">
          <Star size={14} className="fill-pink text-pink" aria-hidden />
          <span className="sr-only">Rated </span>
          {pack.rating.toFixed(1)}
        </span>

        {/* With a mouse the button rises over the picture on hover. */}
        {buy(
          "absolute inset-x-4 bottom-4 hidden px-4 text-sm translate-y-3 opacity-0 transition-all duration-300 focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:inline-flex",
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">{SITE.shop}</p>
        <h2 className="mt-1.5 line-clamp-2 font-sans text-sm font-semibold normal-case leading-snug text-heading sm:text-lg">
          {pack.name}
        </h2>
        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-bold text-burgundy sm:text-lg">
            {formatCents(pack.priceCents, pack.currency)}
          </span>
          {pack.compareAtCents !== null && pack.saleOff !== null && (
            <s className="text-sm text-muted">
              {formatCents(pack.compareAtCents, pack.currency)}
            </s>
          )}
        </p>
        <p className="mt-1.5 text-xs text-muted">
          {pack.reviewCount} {pack.reviewCount === 1 ? "review" : "reviews"} on Etsy
        </p>
        {/* Touch screens have no hover, so the button is always there. */}
        <div className="mt-auto hidden pt-3 [@media(hover:none)]:block">
          {buy("relative flex min-h-11 w-full px-2 text-[13px] sm:text-sm")}
        </div>
      </div>
    </article>
  );
}
