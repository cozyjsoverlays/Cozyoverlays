import Image from "next/image";
import Link from "next/link";
import { AddButton } from "@/components/commerce/BuyButtons";
import { SitePrice } from "@/components/commerce/SitePrice";
import { etsyImage } from "@/lib/etsy-image";
import type { PairPack } from "@/lib/pairs";

/** Packs that complete this one, each with its own small "Add" button. */
export function PairsWellWith({ packs, onLeave }: { packs: PairPack[]; onLeave?: () => void }) {
  if (packs.length === 0) return null;
  return (
    <div>
      <h2 className="font-sans text-base font-bold normal-case text-heading">Pairs well with</h2>
      <ul className="mt-3 flex flex-col gap-3">
        {packs.map((p) => (
          <li key={p.slug} className="flex items-center gap-3 rounded-2xl bg-surface-2 p-2.5 pr-3">
            <Image
              src={etsyImage(p.image, "thumb")}
              alt=""
              width={72}
              height={56}
              className="h-14 w-[72px] shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${p.slug}`}
                onClick={onLeave}
                className="line-clamp-2 text-sm font-semibold leading-snug text-heading hover:text-lavender"
              >
                {p.name}
              </Link>
              <SitePrice pack={p} className="mt-0.5 text-sm" />
            </div>
            <AddButton pack={p} size="small" onAdd={onLeave} />
          </li>
        ))}
      </ul>
    </div>
  );
}
