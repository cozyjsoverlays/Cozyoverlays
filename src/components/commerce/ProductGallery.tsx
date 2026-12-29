"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Maximize2 } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { ProductLightbox } from "@/components/commerce/ProductLightbox";
import { PackPreview } from "@/components/commerce/PackPreview";
import { packGalleryAlt } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";
import { clsx } from "@/lib/clsx";

/** The moving preview comes before the first photo. */
const PREVIEW = -1;

export function ProductGallery({ product }: { product: ProductDTO }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(PREVIEW);

  const photos = product.images.length ? product.images : [product.image];
  const moving = active === PREVIEW;

  const thumb = (on: boolean) =>
    clsx(
      "relative block aspect-square w-full overflow-hidden rounded-lg border transition-all",
      on
        ? "border-lavender/70 ring-2 ring-lavender/30"
        : "border-subtle opacity-70 hover:opacity-100",
    );

  return (
    <>
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-subtle bg-black/40">
        {moving ? (
          <PackPreview product={product} />
        ) : (
          <Image
            src={etsyImage(photos[active], "large")}
            alt={packGalleryAlt(product.name, product.category, active)}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {/* Covers the picture; the preview's own pause button sits above it. */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open larger preview of the ${product.name} animated stream overlay pack`}
          className="absolute inset-0 z-10 rounded-2xl"
        />
        <span
          aria-hidden
          className="preview-control pointer-events-none absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-paper/80 px-3 py-1.5 text-xs font-bold text-heading"
        >
          <Maximize2 size={13} />
          Expand
        </span>
      </div>

      {/* Thumbnail strip - the preview, then every photo from the listing */}
      <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
        <li>
          <button
            type="button"
            onClick={() => setActive(PREVIEW)}
            aria-label={`Show the animated preview of ${product.name}`}
            aria-current={moving}
            className={thumb(moving)}
          >
            <Image
              src={etsyImage(product.image, "thumb")}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white">
              <Play size={20} fill="currentColor" />
            </span>
          </button>
        </li>
        {photos.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${photos.length} for ${product.name}`}
              aria-current={i === active}
              className={thumb(i === active)}
            >
              <Image
                src={etsyImage(src, "thumb")}
                alt={packGalleryAlt(product.name, product.category, i)}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <ProductLightbox
        product={open ? product : null}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
