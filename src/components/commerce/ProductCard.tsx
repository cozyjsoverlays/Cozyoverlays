"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Maximize2 } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { formatCents } from "@/lib/money";
import { AddToCartButtons } from "@/components/commerce/AddToCartButtons";
import { WishlistButton } from "@/components/commerce/WishlistButton";
import { packGalleryAlt } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";

interface ProductCardProps {
  product: ProductDTO;
  onOpenMedia: (product: ProductDTO) => void;
}

export function ProductCard({ product, onOpenMedia }: ProductCardProps) {
  const [hover, setHover] = useState(false);
  const [frame, setFrame] = useState(0);
  // The other photos are only needed for the hover slideshow. Rendering them up
  // front put over 1,100 images in the HTML of the largest collection.
  const [primed, setPrimed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const photos = product.images.length ? product.images : [product.image];
  const canFlip = !product.video && photos.length > 1;

  const saleOff =
    product.compareAtCents && product.compareAtCents > product.priceCents
      ? Math.round(100 - (product.priceCents / product.compareAtCents) * 100)
      : null;

  // Hovering plays the pack's own listing photos as a slideshow - a real
  // preview of what's inside, without needing a video file.
  useEffect(() => {
    if (!hover || !canFlip) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % photos.length), 900);
    return () => clearInterval(id);
  }, [hover, canFlip, photos.length]);

  const handleEnter = () => {
    setHover(true);
    setPrimed(true);
    if (product.video && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
  };
  const handleLeave = () => {
    setHover(false);
    setFrame(0);
    if (product.video && videoRef.current) videoRef.current.pause();
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="ink-card ink-card-hover group relative flex flex-col overflow-hidden"
    >
      {/* The whole card is one link to the pack page. Interactive controls
          below sit above it with a higher z-index so they still work. */}
      <Link
        href={`/shop/${product.slug}`}
        aria-label={`View ${product.name} - animated stream overlay pack`}
        className="absolute inset-0 z-10"
      >
        <span className="sr-only">View {product.name}</span>
      </Link>

      {/* Window chrome: a title bar with three dots and a close cross. It
          is scenery, not a control - nothing here is clickable. */}
      <span aria-hidden className="window-bar">
        <span className="window-bar__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="window-bar__x" />
      </span>

      <div className="relative aspect-[4/3] w-full overflow-hidden border-b-3 border-ink bg-surface-2">
        {(primed ? photos : photos.slice(0, 1)).map((src, i) => (
          <Image
            key={src}
            src={etsyImage(src, "card")}
            alt={packGalleryAlt(product.name, product.category, i)}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-contain transition-opacity duration-500 ${
              i === (hover && canFlip ? frame : 0) ? "opacity-100" : "opacity-0"
            } ${hover && !canFlip && !product.video ? "cover-tour" : ""}`}
            priority={false}
          />
        ))}

        {product.video && (
          <video
            ref={videoRef}
            src={product.video}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Animated preview of the ${product.name} stream overlay pack`}
            title={`${product.name} - animated stream overlay preview`}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
              hover ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <span className="absolute left-3 top-3 z-20 flex flex-wrap gap-1.5">
          {product.bestseller && (
            <span className="rounded-full border-2 border-ink bg-lavender px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-surface">
              ★ Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full border-2 border-ink bg-pink px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-on-accent">
              ✦ New
            </span>
          )}
          {saleOff !== null && (
            <span className="rounded-full border-2 border-ink bg-burgundy px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-surface">
              -{saleOff}%
            </span>
          )}
        </span>

        {/* Expand opens the lightbox without leaving the page */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onOpenMedia(product);
          }}
          aria-label={`Open larger preview of ${product.name}`}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-surface px-2.5 py-1 text-[11px] font-extrabold text-ink opacity-0 transition-opacity group-hover:opacity-100"
        >
          {product.video ? <Play size={12} /> : <Maximize2 size={12} />}
          {product.video ? "Preview" : "Expand"}
        </button>

        {product.video && (
          <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-surface px-2.5 py-1 text-[11px] font-extrabold text-ink">
            <Play size={11} fill="currentColor" /> Video
          </span>
        )}

        {/* Photo counter, so people know there's more to see */}
        {canFlip && (
          <span className="absolute bottom-3 left-3 z-20 rounded-full border-2 border-ink bg-surface px-2.5 py-1 text-[11px] font-extrabold text-ink">
            {hover ? `${frame + 1}/${photos.length}` : `${photos.length} photos`}
          </span>
        )}

      </div>

      <span className="absolute right-3 top-3 z-20">
        <WishlistButton slug={product.slug} name={product.name} />
      </span>

      {/* Listing block, read top to bottom the way a marketplace row is:
          what it is, then what it costs, then what you get, then the buttons.
          The price is the loudest thing here on purpose. */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[2.6em] text-sm font-bold leading-snug text-ink transition-colors group-hover:text-lavender">
          {product.name}
        </h3>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-2xl font-black leading-none text-burgundy">
            {formatCents(product.priceCents, product.currency)}
          </span>
          {product.compareAtCents && (
            <span className="text-sm font-semibold text-muted line-through">
              {formatCents(product.compareAtCents, product.currency)}
            </span>
          )}
          <span className="label ml-auto text-muted">Instant download</span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-body">{product.description}</p>

        <ul className="mt-3.5 flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <li
              key={f}
              className="rounded-full border-2 border-ink/70 bg-surface-2 px-2.5 py-0.5 text-[11px] font-bold text-ink"
            >
              {f}
            </li>
          ))}
        </ul>

        <div className="relative z-20 mt-5">
          <AddToCartButtons
            item={{
              slug: product.slug,
              name: product.name,
              priceCents: product.priceCents,
              image: product.image,
              currency: product.currency,
            }}
            etsyUrl={product.etsyUrl}
          />
        </div>
      </div>
    </motion.article>
  );
}
