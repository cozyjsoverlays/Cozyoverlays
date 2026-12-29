"use client";

import { useState } from "react";
import Link from "next/link";
import { familyOf } from "@/data/families";
import { clsx } from "@/lib/clsx";

/** A card shows this many choices; the rest wait behind a "+7" button. */
const CARD_LIMIT = 5;

interface VariantSwatchesProps {
  /** The pack being shown. */
  slug: string;
  /** On a card: switch the card instead of opening the other pack's page. */
  onPick?: (slug: string) => void;
  size?: "card" | "page";
}

/**
 * The round choices under a pack: characters, or colours. Each one is a real
 * link to that pack's page, so every version stays reachable without a script.
 */
export function VariantSwatches({ slug, onPick, size = "card" }: VariantSwatchesProps) {
  const [all, setAll] = useState(false);
  const family = familyOf(slug);
  if (!family) return null;
  const current = family.members.find((m) => m.slug === slug);
  const kind = family.kind === "color" ? "Color" : "Character";
  const folded = size === "card" && !all && family.members.length > CARD_LIMIT + 1;
  const isHidden = (m: { slug: string }, i: number) => folded && i >= CARD_LIMIT && m.slug !== slug;
  const hiddenCount = family.members.filter(isHidden).length;

  return (
    <div>
      <p className={size === "page" ? "text-base text-body" : "text-sm text-body"}>
        {kind}: <span className="font-bold text-heading">{current?.label}</span>
      </p>
      <ul className={clsx("flex flex-wrap", size === "page" ? "mt-3 gap-3" : "mt-2 gap-2")}>
        {family.members.map((m, i) => {
          const on = m.slug === slug;
          return (
            <li key={m.slug} className={isHidden(m, i) ? "hidden" : undefined}>
              <Link
                href={`/shop/${m.slug}`}
                scroll={!onPick}
                prefetch={false}
                aria-label={`${family.name}: ${m.label}`}
                aria-current={on ? "true" : undefined}
                title={m.label}
                onClick={
                  onPick
                    ? (e) => {
                        // Ctrl/Cmd/Shift click still opens the page.
                        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                        e.preventDefault();
                        onPick(m.slug);
                      }
                    : undefined
                }
                className={clsx(
                  "flex items-center justify-center rounded-full border transition-transform hover:scale-105",
                  size === "page" ? "h-12 w-12 text-2xl" : "h-10 w-10 text-xl",
                  on
                    ? "border-transparent ring-2 ring-ink ring-offset-2 ring-offset-surface"
                    : "border-subtle",
                  family.kind === "character" && "bg-surface-2",
                )}
                style={family.kind === "color" ? { background: m.swatch } : undefined}
              >
                {family.kind === "character" && <span aria-hidden>{m.swatch}</span>}
              </Link>
            </li>
          );
        })}
        {hiddenCount > 0 && (
          <li>
            <button
              type="button"
              onClick={() => setAll(true)}
              aria-label={`Show ${hiddenCount} more: ${family.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-subtle bg-surface text-xs font-bold text-heading hover:border-lavender"
            >
              +{hiddenCount}
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
