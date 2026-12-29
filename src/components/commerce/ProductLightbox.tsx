"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { formatCents } from "@/lib/money";
import { AddToCartButtons } from "@/components/commerce/AddToCartButtons";
import { packGalleryAlt, packImageAlt } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";
import { clsx } from "@/lib/clsx";

interface ProductLightboxProps {
  product: ProductDTO | null;
  onClose: () => void;
}

/** Everything the listing has to show, video first. */
type Slide = { kind: "video"; src: string } | { kind: "photo"; src: string };

function slidesOf(product: ProductDTO | null): Slide[] {
  if (!product) return [];
  const photos = product.images.length ? product.images : [product.image];
  return [
    ...(product.video ? ([{ kind: "video", src: product.video }] as Slide[]) : []),
    ...photos.filter(Boolean).map((src) => ({ kind: "photo", src }) as Slide),
  ];
}

export function ProductLightbox({ product, onClose }: ProductLightboxProps) {
  const slides = slidesOf(product);
  const [at, setAt] = useState(0);

  // Opening a different pack has to start at its own first slide, or the
  // index left over from the last one points into the wrong listing.
  useEffect(() => setAt(0), [product?.slug]);

  const go = useCallback(
    (step: number) =>
      setAt((i) =>
        slides.length ? (i + step + slides.length) % slides.length : 0,
      ),
    [slides.length],
  );

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose, go]);

  if (typeof document === "undefined") return null;
  const slide = slides[Math.min(at, Math.max(slides.length - 1, 0))];

  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} preview`}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-paper/85" />

          <motion.div
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-subtle bg-surface shadow-card"
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper/60 text-heading transition-colors hover:bg-paper"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-video w-full bg-black">
              {slide?.kind === "video" ? (
                <video
                  key={slide.src}
                  src={slide.src}
                  className="h-full w-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  aria-label={`Animated preview of the ${product.name} stream overlay pack`}
                  title={`${product.name} - animated stream overlay preview`}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide?.src ?? product.image}
                  alt={
                    slides.length > 1
                      ? packGalleryAlt(product.name, product.category, at)
                      : packImageAlt(product.name, product.category)
                  }
                  // Listing photos are not all one shape, so they are fitted
                  // rather than cropped: showing the whole thing is the one
                  // job this view has, and cover would undo it.
                  className="h-full w-full object-contain"
                />
              )}

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous"
                    className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper/70 text-heading transition-colors hover:bg-paper"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next"
                    className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-paper/70 text-heading transition-colors hover:bg-paper"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <span
                    aria-live="polite"
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-paper/70 px-3 py-1 text-xs font-bold text-heading"
                  >
                    {at + 1} / {slides.length}
                  </span>
                </>
              )}
            </div>

            {slides.length > 1 && (
              <ul className="flex gap-2 overflow-x-auto px-5 pt-4">
                {slides.map((s, i) => (
                  <li key={s.src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setAt(i)}
                      aria-label={
                        s.kind === "video"
                          ? "Show the animated preview"
                          : `Show photo ${i + 1} of ${slides.length}`
                      }
                      aria-current={i === at}
                      className={clsx(
                        "relative block h-14 w-14 overflow-hidden rounded-lg border bg-black/40 transition-all",
                        i === at
                          ? "border-lavender ring-2 ring-lavender/40"
                          : "border-subtle opacity-70 hover:opacity-100",
                      )}
                    >
                      {s.kind === "video" ? (
                        <span className="flex h-full w-full items-center justify-center text-heading">
                          <Play size={18} />
                        </span>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={etsyImage(s.src, "thumb")}
                          alt=""
                          aria-hidden
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-col gap-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/shop/${product.slug}`}
                    onClick={onClose}
                    className="text-lg font-extrabold text-heading hover:text-lavender"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-body">{product.description}</p>
                </div>
                <span className="shrink-0 text-lg font-extrabold text-lavender">
                  {formatCents(product.priceCents, product.currency)}
                </span>
              </div>
              <AddToCartButtons
                item={{
                  slug: product.slug,
                  name: product.name,
                  priceCents: product.priceCents,
                  image: product.image,
                  currency: product.currency,
                }}
                variant="detail"
                etsyUrl={product.etsyUrl}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
