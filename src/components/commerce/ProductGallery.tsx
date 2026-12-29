"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronRight, Play, Maximize2 } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { ProductLightbox } from "@/components/commerce/ProductLightbox";
import { PackPreview } from "@/components/commerce/PackPreview";
import { packGalleryAlt } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";
import { clsx } from "@/lib/clsx";

/** The moving preview comes before the first photo. */
const PREVIEW = -1;

interface ProductGalleryProps {
  product: ProductDTO;
  /** Off in the quick view, which is a popup already. */
  expand?: boolean;
}

export function ProductGallery({ product, expand = true }: ProductGalleryProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(PREVIEW);

  const photos = product.images.length ? product.images : [product.image];
  const moving = active === PREVIEW;

  // The arrow shows while there are thumbnails further to the right.
  const strip = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const update = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  const thumb = (on: boolean) =>
    clsx(
      "relative block aspect-[5/4] w-full overflow-hidden rounded-xl border-2 transition-colors",
      on ? "border-heading" : "border-transparent hover:border-lavender",
    );

  return (
    <>
      <div className="group relative aspect-square w-full overflow-hidden rounded-2xl bg-surface-2">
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
        {expand && (
          <>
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
          </>
        )}
      </div>

      {/* Thumbnail strip - the preview, then every photo from the listing */}
      <div className="relative mt-3">
      <ul ref={strip} className="no-scrollbar flex gap-2.5 overflow-x-auto overscroll-x-contain">
        <li className="w-[21%] shrink-0 sm:w-[17.5%]">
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
          <li key={src} className="w-[21%] shrink-0 sm:w-[17.5%]">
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
      {more && (
        <button
          type="button"
          onClick={() =>
            strip.current?.scrollBy({ left: strip.current.clientWidth * 0.8, behavior: "smooth" })
          }
          aria-label="More photos"
          className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-heading shadow-card hover:text-lavender"
        >
          <ChevronRight size={20} aria-hidden />
        </button>
      )}
      </div>

      <ProductLightbox
        product={open ? product : null}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
