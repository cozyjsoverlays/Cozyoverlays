import { getAllProductsSync } from "@/lib/products";
import { pairsFor } from "@/lib/pairs";

export const dynamic = "force-static";

/**
 * Pack -> the pack that goes with it, for the quick view. The quick view opens
 * on any page, so it fetches this once instead of every card carrying a second
 * pack in the page.
 */
export function GET() {
  return Response.json(
    Object.fromEntries(
      getAllProductsSync().flatMap((p) => {
        const [pair] = pairsFor(p.slug, 1);
        return pair ? [[p.slug, pair]] : [];
      }),
    ),
  );
}
