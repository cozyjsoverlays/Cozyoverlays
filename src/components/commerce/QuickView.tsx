"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { BuyButtons } from "@/components/commerce/BuyButtons";
import { PackTitle } from "@/components/commerce/PackTitle";
import { PairsWellWith } from "@/components/commerce/PairsWellWith";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import { ShareRow } from "@/components/commerce/ShareRow";
import { VariantSwatches } from "@/components/commerce/VariantSwatches";
import type { PairPack } from "@/lib/pairs";
import { useQuickView } from "@/store/quick-view";

let pairs: Promise<Record<string, PairPack>> | null = null;

/** Fetched once, the first time a quick view opens. Without it the row is left out. */
function loadPairs() {
  pairs ??= fetch("/pairs.json")
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => {
      pairs = null;
      return {};
    });
  return pairs;
}

/**
 * The popup behind "Choose options" on a card: photos, price, colors and the
 * buy buttons, without leaving the list. The native dialog brings the focus
 * trap, the Escape key and the way back to the card.
 */
export function QuickView() {
  const { pack: lead, options, close } = useQuickView();
  const [picked, setPicked] = useState<string | null>(null);
  const [pairOf, setPairOf] = useState<Record<string, PairPack>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  useEffect(() => {
    setPicked(null);
    if (!lead) {
      dialog.current?.close();
      return;
    }
    if (!dialog.current?.open) dialog.current?.showModal();
    void loadPairs().then(setPairOf);
  }, [lead]);

  // The browser's back button changes the page behind the popup.
  useEffect(() => close(), [path, close]);

  const pack = options.find((o) => o.slug === picked) ?? lead;
  const pair = pack && pairOf[pack.slug];

  return (
    <dialog
      ref={dialog}
      aria-label={pack ? `Quick view: ${pack.name}` : "Quick view"}
      onClose={close}
      // A click on the backdrop lands on the dialog itself.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="quick-view"
    >
      {pack && (
        <div className="quick-view__body">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-heading shadow-card hover:text-lavender"
          >
            <X size={20} aria-hidden />
          </button>

          <div className="quick-view__media">
            <ProductGallery key={pack.slug} product={pack} expand={false} />
          </div>

          <div className="quick-view__info">
            <PackTitle
              pack={pack}
              heading={
                <h2 className="font-sans text-2xl font-bold normal-case leading-tight text-heading">
                  <Link href={`/shop/${pack.slug}`} onClick={close} className="hover:text-lavender">
                    {pack.name}
                  </Link>
                </h2>
              }
            />
            <p className="text-[15px] leading-relaxed text-body">{pack.description}</p>
            {options.length > 0 && (
              <VariantSwatches slug={pack.slug} onPick={setPicked} size="page" />
            )}
            <BuyButtons pack={pack} onLeave={close} />
            <ShareRow slug={pack.slug} name={pack.name} image={pack.image} />
            {pair && <PairsWellWith packs={[pair]} onLeave={close} />}
            <Link
              href={`/shop/${pack.slug}`}
              onClick={close}
              className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-bold text-lavender hover:text-burgundy"
            >
              See all details <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </dialog>
  );
}
