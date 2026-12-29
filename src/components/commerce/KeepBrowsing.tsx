"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { ProductLightbox } from "@/components/commerce/ProductLightbox";

export interface BrowseGroup {
  id: string;
  title: string;
  /** Where the full set lives, when there is more than fits here. */
  href?: string;
  products: ProductDTO[];
}

/**
 * The tail of a product page: group after group of other packs, each sliding
 * in as the reader reaches it.
 *
 * Every group is in the server-rendered HTML from the start. The reveal is
 * added by JavaScript after mount rather than baked into the markup, which
 * matters for two reasons: a crawler - and a reader with JavaScript off -
 * gets plain visible links to every pack here, and nothing depends on a
 * script having run. The groups sit far below the fold, so arming them after
 * the first paint is never seen.
 */
export function KeepBrowsing({ groups }: { groups: BrowseGroup[] }) {
  const [active, setActive] = useState<ProductDTO | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    // Honour the reader's setting: no arming, no observer, nothing moves.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(
      host.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (items.length === 0) return;

    for (const el of items) el.classList.add("reveal-armed");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          io.unobserve(entry.target); // once in, it stays in
        }
      },
      // Start the move a little before the group reaches the viewport, so it
      // has settled by the time it is properly on screen.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    for (const el of items) io.observe(el);
    return () => io.disconnect();
  }, [groups]);

  if (groups.length === 0) return null;

  return (
    <div ref={root}>
      {groups.map((group, i) => (
        <section
          key={group.id}
          // The first group is already in view when the reader arrives at the
          // bottom of the page, so it is not part of the reveal.
          {...(i > 0 ? { "data-reveal": "" } : {})}
          className={i > 0 ? "mt-16" : undefined}
          style={
            i > 0 ? ({ "--reveal-delay": "0ms" } as React.CSSProperties) : undefined
          }
          aria-labelledby={`browse-${group.id}`}
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id={`browse-${group.id}`}
              className="text-2xl font-extrabold text-heading"
            >
              {group.title}
            </h2>
            {group.href && (
              <Link
                href={group.href}
                className="inline-flex items-center gap-1 text-sm font-bold text-lavender hover:underline"
              >
                See all <ArrowRight size={15} />
              </Link>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onOpenMedia={setActive}
              />
            ))}
          </div>
        </section>
      ))}

      <div className="mt-14 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-full border-3 border-ink bg-primary px-7 py-3 text-sm font-extrabold uppercase tracking-wider text-on-primary shadow-ink-sm transition-all press-3d hover:-translate-y-[3px] hover:shadow-ink"
        >
          Browse every pack <ArrowRight size={16} />
        </Link>
      </div>

      <ProductLightbox product={active} onClose={() => setActive(null)} />
    </div>
  );
}
