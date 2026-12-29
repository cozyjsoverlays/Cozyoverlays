"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { packGalleryAlt } from "@/lib/seo";
import { etsyImage } from "@/lib/etsy-image";
import { clsx } from "@/lib/clsx";

/**
 * The moving preview at the top of a pack page.
 *
 * A pack with its own video plays it. Every other pack gets a reel built from
 * its listing photos: a slow camera move over each one, or a tour of the cover
 * when the listing has a single photo. The reel shows only real photos of the
 * pack, and it is drawn by the browser, so it adds no video to download.
 */
export function PackPreview({ product }: { product: ProductDTO }) {
  return product.video ? (
    <PackVideo product={product} src={product.video} />
  ) : (
    <PackReel product={product} />
  );
}

/** Null until the browser has been asked, so the server renders a still. */
function useMotionAllowed(): boolean | null {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setAllowed(!q.matches);
    read();
    q.addEventListener("change", read);
    return () => q.removeEventListener("change", read);
  }, []);
  return allowed;
}

function PauseButton({
  paused,
  onToggle,
}: {
  paused: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Play the preview" : "Pause the preview"}
      className={clsx(
        "absolute bottom-4 left-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper/80 text-heading hover:bg-paper",
        !paused && "preview-control",
      )}
    >
      {paused ? <Play size={16} /> : <Pause size={16} />}
    </button>
  );
}

/* ------------------------------------------------------------------ video */

function PackVideo({ product, src }: { product: ProductDTO; src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const motion = useMotionAllowed();
  const [paused, setPaused] = useState(true);

  // Started from here rather than with `autoPlay`, so someone who asked their
  // device for less motion gets the cover and a play button instead.
  useEffect(() => {
    if (motion) void ref.current?.play().catch(() => {});
  }, [motion]);

  return (
    <>
      {/* The videos are wider than the frame: the cover, blurred, fills the rest. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={etsyImage(product.image, "thumb")}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-75"
      />
      <video
        ref={ref}
        src={src}
        // Shown until the video plays, and all there is without motion.
        poster={etsyImage(product.image, "large")}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        aria-label={`Animated preview of the ${product.name} stream overlay pack`}
        className="absolute inset-0 h-full w-full object-contain"
      />
      <PauseButton
        paused={paused}
        onToggle={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) void v.play().catch(() => {});
          else v.pause();
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------- reel */

/** Where the camera looks (percent of the photo) and how close it is. */
type Camera = [x: number, y: number, zoom: number];
type Shot = { src: string; from: Camera; to: Camera };

const WHOLE: Camera = [50, 50, 1];
/** Covers put the main screen top left, panels right and webcams below. */
const COVER_STOPS: Camera[] = [WHOLE, [30, 32, 1.7], [76, 34, 1.7], [42, 78, 1.7]];
const MOVES: [Camera, Camera][] = [
  [[50, 50, 1.16], WHOLE],
  [[40, 50, 1.16], [60, 50, 1.16]],
  [WHOLE, [50, 45, 1.16]],
  [[60, 50, 1.16], [40, 50, 1.16]],
];
const MAX_PHOTOS = 6;

function shotsFor(photos: string[]): Shot[] {
  if (photos.length === 1) {
    return COVER_STOPS.map((from, i) => ({
      src: etsyImage(photos[0], "large"),
      from,
      to: COVER_STOPS[(i + 1) % COVER_STOPS.length],
    }));
  }
  return photos.slice(0, MAX_PHOTOS).map((photo, i) => {
    const [from, to] =
      i === 0 ? [WHOLE, [32, 34, 1.4] as Camera] : MOVES[(i - 1) % MOVES.length];
    return { src: etsyImage(photo, i === 0 ? "large" : "card"), from, to };
  });
}

/** Never lets the edge of the photo come into the frame. */
function transform([x, y, zoom]: Camera): string {
  const limit = (zoom - 1) * 50;
  const shift = (at: number) =>
    Math.max(-limit, Math.min(limit, (50 - at) * zoom)).toFixed(2);
  return `translate(${shift(x)}%, ${shift(y)}%) scale(${zoom})`;
}

function PackReel({ product }: { product: ProductDTO }) {
  const box = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  const shots = useMemo(
    () => shotsFor(product.images.length ? product.images : [product.image]),
    [product.images, product.image],
  );
  const shotAt = (t: number) => shots[t % shots.length];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  // Fetch the next photo while this one is still on screen.
  const next = shotAt(tick + 1).src;
  useEffect(() => {
    if (motion && inView) new window.Image().src = next;
  }, [motion, inView, next]);

  const still = paused || !inView;

  return (
    <div
      ref={box}
      className={clsx("absolute inset-0 overflow-hidden", still && "reel-still")}
    >
      {/* What the server sends, and all there is when motion is turned off. */}
      <Image
        src={etsyImage(product.image, "large")}
        alt={packGalleryAlt(product.name, product.category, 0)}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />

      {motion && (
        <>
          {/* The last shot stays underneath while the new one fades in. */}
          {[tick - 1, tick]
            .filter((t) => t >= 0)
            .map((t) => {
              const shot = shotAt(t);
              return (
                <div key={t} aria-hidden className="reel-shot absolute inset-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt=""
                    onAnimationEnd={() => {
                      if (t === tick) setTick(t + 1);
                    }}
                    className="reel-move h-full w-full object-cover"
                    style={
                      {
                        "--from": transform(shot.from),
                        "--to": transform(shot.to),
                      } as CSSProperties
                    }
                  />
                </div>
              );
            })}

          <div aria-hidden className="absolute inset-x-3 bottom-1.5 z-10 flex gap-1">
            {shots.map((_, i) => {
              const now = tick % shots.length;
              return (
                <span
                  key={i}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-black/45"
                >
                  <span
                    // A new key restarts the bar when the reel comes round.
                    key={i === now ? tick : "idle"}
                    className={clsx(
                      "block h-full rounded-full bg-white",
                      i > now && "w-0",
                      i === now && "reel-bar",
                    )}
                  />
                </span>
              );
            })}
          </div>
          <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} />
        </>
      )}
    </div>
  );
}
