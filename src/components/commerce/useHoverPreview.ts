"use client";

import { useEffect, useRef, useState } from "react";
import type { ProductDTO } from "@/lib/products";

/**
 * What a pack card does under the mouse: play the pack's video, or go through
 * its listing photos when it has none. `primed` stays false until the first
 * hover: rendering every photo up front put over 1,100 images in the HTML of
 * the largest collection.
 */
export function useHoverPreview(product: ProductDTO) {
  const [hover, setHover] = useState(false);
  const [frame, setFrame] = useState(0);
  const [primed, setPrimed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const photos = product.images.length ? product.images : [product.image];
  const canFlip = !product.video && photos.length > 1;

  useEffect(() => {
    if (!hover || !canFlip) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % photos.length), 900);
    return () => clearInterval(id);
  }, [hover, canFlip, photos.length]);

  const onMouseEnter = () => {
    setHover(true);
    setPrimed(true);
    if (product.video && videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
  };
  const onMouseLeave = () => {
    setHover(false);
    setFrame(0);
    if (product.video && videoRef.current) videoRef.current.pause();
  };

  return { hover, frame, primed, photos, canFlip, videoRef, onMouseEnter, onMouseLeave };
}
