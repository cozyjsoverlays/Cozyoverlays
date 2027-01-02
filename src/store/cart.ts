"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/** What the bundle remembers about a pack. Prices are the ones on this site. */
export interface CartItem {
  slug: string;
  name: string;
  priceCents: number;
  /** Before the site sale. */
  regularCents: number;
  image: string;
  currency: string;
}

/** The part of a product the bundle needs. */
export interface BundlePack {
  slug: string;
  name: string;
  image: string;
  currency: string;
  sitePriceCents: number;
  regularCents: number;
  etsyUrl: string | null;
  /** False: only Etsy sells it. */
  onSite: boolean;
}

export function cartItem(p: BundlePack): CartItem {
  return {
    slug: p.slug,
    name: p.name,
    priceCents: p.sitePriceCents,
    regularCents: p.regularCents,
    image: p.image,
    currency: p.currency,
  };
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  /** True on a page that already shows the bundle, so adding opens nothing. */
  onPage: boolean;
  add: (item: CartItem) => void;
  remove: (slug: string) => void;
  /** Takes today's prices; a pack that is no longer sold leaves the bundle. */
  reprice: (packs: Pick<BundlePack, "slug" | "sitePriceCents" | "regularCents">[]) => void;
  clear: () => void;
  has: (slug: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setOnPage: (onPage: boolean) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      onPage: false,
      add: (item) =>
        set((state) => ({
          // Digital goods: one of each. Adding again refreshes the price.
          items: state.items.some((i) => i.slug === item.slug)
            ? state.items.map((i) => (i.slug === item.slug ? item : i))
            : [...state.items, item],
          isOpen: !state.onPage,
        })),
      remove: (slug) =>
        set((state) => ({
          items: state.items.filter((i) => i.slug !== slug),
        })),
      reprice: (packs) =>
        set((state) => ({
          items: state.items.flatMap((i) => {
            const p = packs.find((pack) => pack.slug === i.slug);
            return p ? [{ ...i, priceCents: p.sitePriceCents, regularCents: p.regularCents }] : [];
          }),
        })),
      clear: () => set({ items: [] }),
      has: (slug) => get().items.some((i) => i.slug === slug),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      setOnPage: (onPage) => set({ onPage }),
    }),
    {
      name: "cozy-cart",
      // Version 0 kept full prices from before the site sale; those carts
      // start again rather than charge the old price.
      version: 1,
      migrate: () => ({ items: [] }),
      // Only persist the line items, not the drawer open/closed UI state.
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function cartSubtotalCents(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.priceCents, 0);
}

export function cartRegularCents(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.regularCents, 0);
}
