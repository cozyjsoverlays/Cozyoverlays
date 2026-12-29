import Link from "next/link";
import { clsx } from "@/lib/clsx";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

// Chunky, fully rounded, generous tap area. The light top edge and the 3px
// travel on :active live in .press-3d, which each theme defines for itself.
const base =
  "group relative inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-3 border-ink px-6 py-3 text-sm font-extrabold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none press-3d";

// `primary`/`on-primary` are chosen together by the theme, so the fill and
// the text on it can never drift out of contrast with each other.
const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary shadow-ink hover:-translate-y-[4px] hover:shadow-ink-lg",
  secondary:
    "bg-surface text-ink shadow-ink hover:-translate-y-[4px] hover:shadow-ink-lg",
  // Ghost is the only variant with no keyline - it sits inside other outlined
  // elements, where a second black edge would read as a double border.
  ghost: "border-transparent text-body hover:text-on-accent hover:bg-pink/25",
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className,
  ariaLabel,
}: ButtonProps) {
  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  const classes = clsx(base, variants[variant], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
