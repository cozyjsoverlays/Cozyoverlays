"use client";

import { create } from "zustand";
import type { RatedProduct } from "@/lib/reviews";

interface QuickViewState {
  pack: RatedProduct | null;
  /** Other characters or colours of the same design, the pack included. */
  options: RatedProduct[];
  open: (pack: RatedProduct, options?: RatedProduct[]) => void;
  close: () => void;
}

/** One quick view for the whole site: any card opens it, the layout holds it. */
export const useQuickView = create<QuickViewState>()((set) => ({
  pack: null,
  options: [],
  open: (pack, options = []) => set({ pack, options }),
  close: () => set({ pack: null }),
}));
