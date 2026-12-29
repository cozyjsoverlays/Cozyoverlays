import { Sticker, type StickerName } from "@/components/ui/Stickers";
import { THEME } from "@/data/site";

/**
 * Charms hanging off the underside of the header, the way a strap hangs from
 * a handheld console.
 *
 * Desktop only: on a phone the header is already tight and anything dangling
 * under it would land on the first line of content. Each charm sits on its
 * own string and swings a little, from its top - which is why the swing
 * animation is on a wrapper with `origin-top` rather than on the sticker.
 */

const CHARMS: { name: StickerName; size: number; drop: number; swing: number; left: string }[] = [
  { name: "star", size: 24, drop: 10, swing: 5, left: "11%" },
  { name: "capsule", size: 21, drop: 18, swing: 7, left: "18%" },
  { name: "paw", size: 20, drop: 8, swing: 4, left: "82%" },
  { name: "bandage", size: 23, drop: 15, swing: 6, left: "89%" },
];

export function Charms() {
  // Jelly only - the strings would hang off nothing under the other themes.
  if (THEME !== "jelly") return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-full hidden h-0 xl:block"
    >
      {CHARMS.map((charm, i) => (
        <span
          key={charm.name}
          className="absolute top-0 origin-top animate-swing"
          style={
            {
              left: charm.left,
              "--swing": `${charm.swing}deg`,
              animationDelay: `${i * 420}ms`,
            } as React.CSSProperties
          }
        >
          {/* the string */}
          <span
            className="block w-px bg-line/70"
            style={{ height: charm.drop }}
          />
          <span className="block -translate-x-1/2">
            <Sticker name={charm.name} size={charm.size} tilt={0} animate={false} />
          </span>
        </span>
      ))}
    </div>
  );
}
