import { Star } from "lucide-react";

/** Five stars, filled to the exact value (4.7 fills the last one partly). */
export function StarRating({
  value,
  size = 16,
  label,
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  const row = (className: string) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={size} className={`shrink-0 ${className}`} aria-hidden />
    ));
  return (
    <span
      role="img"
      aria-label={label ?? `${Number(value.toFixed(1))} out of 5 stars`}
      className="relative inline-flex w-max"
    >
      <span className="flex gap-0.5">{row("text-burgundy/35")}</span>
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden"
        style={{ width: `${(value / 5) * 100}%` }}
      >
        {row("fill-pink text-burgundy")}
      </span>
    </span>
  );
}
