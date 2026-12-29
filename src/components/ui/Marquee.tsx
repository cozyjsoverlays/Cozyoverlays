import { clsx } from "@/lib/clsx";

/**
 * A scrolling ticker strip, the band that separates sections in this layout.
 *
 * One track holds the list twice and slides exactly -50%, which lands the
 * second copy where the first began - so the loop has no seam. The duplicate
 * is aria-hidden: a screen reader should hear the words once, not twice.
 *
 * Note: `text-base` is a font size in Tailwind, not a palette colour, so the
 * light strips use `text-surface`. Pale tones always carry `text-ink`:
 * light text on a pale pink block fails contrast badly.
 */

interface MarqueeProps {
  items: string[];
  /** Flat colour block behind the strip. */
  tone?: "pink" | "blue" | "purple" | "burgundy" | "cream";
  /** Right-to-left by default; alternate direction between stacked strips. */
  reverse?: boolean;
  fast?: boolean;
  /** Hairline rules above and below. Off for strips that sit flush. */
  bordered?: boolean;
  className?: string;
}

const TONES: Record<NonNullable<MarqueeProps["tone"]>, string> = {
  pink: "bg-pink text-on-accent",
  blue: "bg-blue text-on-accent",
  purple: "bg-primary text-on-primary",
  burgundy: "bg-burgundy text-surface",
  cream: "bg-surface-2 text-ink",
};

export function Marquee({
  items,
  tone = "pink",
  reverse = false,
  fast = false,
  bordered = true,
  className,
}: MarqueeProps) {
  if (items.length === 0) return null;

  // A short list would leave a gap before the loop repeats, so pad the
  // sequence out before it is duplicated.
  const padded =
    items.length >= 6
      ? items
      : (Array(Math.ceil(6 / items.length)).fill(items).flat() as string[]);

  const copy = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {padded.map((item, i) => (
        <li
          key={`${item}-${i}`}
          className="label flex shrink-0 items-center gap-6 whitespace-nowrap pr-6"
        >
          {item}
          <span aria-hidden className="opacity-60">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={clsx(
        "marquee-track relative w-full overflow-hidden py-2.5",
        TONES[tone],
        bordered && "border-y-3 border-ink",
        className,
      )}
    >
      <div
        className={clsx(
          "flex w-max",
          fast ? "animate-marquee-fast" : reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
      >
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}
