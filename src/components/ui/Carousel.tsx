"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  /** Names the row for screen readers and the arrows. */
  label: string;
  heading: React.ReactNode;
  /** `li` elements, each with its own width. */
  children: React.ReactNode;
}

/**
 * A row that scrolls sideways. It is a plain scroll container, so a finger, a
 * trackpad and the keyboard all work; the arrows only move it by one screen.
 */
export function Carousel({ label, heading, children }: CarouselProps) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) =>
    row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.9, behavior: "smooth" });

  const arrow =
    "inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-heading transition-colors hover:bg-primary hover:text-on-primary disabled:pointer-events-none disabled:opacity-40";

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">{heading}</div>
        {!(edge.start && edge.end) && (
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label={`${label}: previous`} disabled={edge.start} onClick={() => move(-1)} className={arrow}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" aria-label={`${label}: next`} disabled={edge.end} onClick={() => move(1)} className={arrow}>
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
      <ul
        ref={row}
        aria-label={label}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain sm:gap-5"
      >
        {children}
      </ul>
    </div>
  );
}
