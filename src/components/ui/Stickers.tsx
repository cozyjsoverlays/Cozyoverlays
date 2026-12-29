import { clsx } from "@/lib/clsx";
import { THEME } from "@/data/site";

/**
 * Die-cut stickers.
 *
 * Each one is drawn three times: the silhouette filled and stroked white
 * with a fat round join - the paper it is cut from - then its details, then
 * the silhouette once more as a thin rose keyline, which is what stops a
 * pale sticker from dissolving into a pale page.
 *
 * Nothing here is traced from anyone else's artwork.
 *
 * Colours come from the theme variables, so a sticker follows whichever
 * palette is active rather than carrying its own.
 */

export type StickerName =
  | "bandage"
  | "capsule"
  | "star"
  | "bubble"
  | "dpad"
  | "paw"
  | "wings"
  | "cat";

const CUT = {
  fill: "#fff",
  stroke: "#fff",
  strokeWidth: 9,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

/** Every sticker: the shape it is cut from, then what is printed on it. */
const ART: Record<StickerName, { cut: string; art: React.ReactNode }> = {
  // A plaster, laid at an angle, with its gauze pad and air holes.
  bandage: {
    cut: "M14 30 L30 14a9 9 0 0 1 13 0l7 7a9 9 0 0 1 0 13L34 50a9 9 0 0 1-13 0l-7-7a9 9 0 0 1 0-13Z",
    art: (
      <>
        <path
          d="M14 30 L30 14a9 9 0 0 1 13 0l7 7a9 9 0 0 1 0 13L34 50a9 9 0 0 1-13 0l-7-7a9 9 0 0 1 0-13Z"
          fill="var(--pink)"
        />
        <rect
          x="22.5"
          y="22.5"
          width="19"
          height="19"
          rx="4"
          transform="rotate(45 32 32)"
          fill="var(--surface)"
        />
        <g fill="var(--line)" opacity=".75">
          <circle cx="28" cy="28" r="1.7" />
          <circle cx="36" cy="28" r="1.7" />
          <circle cx="28" cy="36" r="1.7" />
          <circle cx="36" cy="36" r="1.7" />
        </g>
      </>
    ),
  },

  // A two-tone capsule with a shine down its upper half.
  capsule: {
    cut: "M18 46 46 18a13 13 0 0 0-18-18L10 28a13 13 0 0 0 8 18Z",
    art: (
      <>
        <path d="M18 46 46 18a13 13 0 0 0-18-18L10 28a13 13 0 0 0 8 18Z" fill="var(--surface)" />
        <path d="M18 46 32 32 14 14a13 13 0 0 0 4 32Z" fill="var(--pink)" />
        <path d="M14 36 24 26" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".8" />
        <path
          d="M18 46 46 18a13 13 0 0 0-18-18L10 28a13 13 0 0 0 8 18Z"
          fill="none"
          stroke="var(--line)"
          strokeWidth="2"
        />
      </>
    ),
  },

  // Five points, deliberately uneven so it reads as cut by hand.
  star: {
    cut: "M32 6 40 24 60 26 45 39 50 58 32 47 13 59 19 39 4 25 24 23Z",
    art: (
      <>
        <path d="M32 6 40 24 60 26 45 39 50 58 32 47 13 59 19 39 4 25 24 23Z" fill="var(--pink)" />
        <path d="M30 17 34 26 44 27" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      </>
    ),
  },

  // Speech bubble built on a pixel grid: stepped corners, stepped tail.
  bubble: {
    cut: "M10 16h4v-4h36v4h4v20h-4v4h-18v4h-4v4h-4v-4h-4v-4h-6v-4h-4Z",
    art: (
      <>
        <path d="M10 16h4v-4h36v4h4v20h-4v4h-18v4h-4v4h-4v-4h-4v-4h-6v-4h-4Z" fill="var(--blue)" />
        <g fill="var(--ink)">
          <rect x="20" y="23" width="5" height="5" />
          <rect x="29" y="23" width="5" height="5" />
          <rect x="38" y="23" width="5" height="5" />
        </g>
      </>
    ),
  },

  // A console D-pad: cross, centre dial, four direction notches.
  dpad: {
    cut: "M24 8h16v16h16v16H40v16H24V40H8V24h16Z",
    art: (
      <>
        <path d="M24 8h16v16h16v16H40v16H24V40H8V24h16Z" fill="var(--surface-2)" />
        <circle cx="32" cy="32" r="7" fill="var(--pink)" />
        <g fill="var(--line)">
          <path d="M32 13 36 20h-8Z" />
          <path d="M32 51 28 44h8Z" />
          <path d="M13 32 20 28v8Z" />
          <path d="M51 32 44 36v-8Z" />
        </g>
      </>
    ),
  },

  // A paw: one pad and four toes.
  paw: {
    cut: "M32 28c9 0 16 6 16 13s-7 11-16 11-16-4-16-11 7-13 16-13ZM14 20a6 7 0 1 1 0 14 6 7 0 0 1 0-14Zm36 0a6 7 0 1 1 0 14 6 7 0 0 1 0-14ZM25 8a6 7 0 1 1 0 14 6 7 0 0 1 0-14Zm14 0a6 7 0 1 1 0 14 6 7 0 0 1 0-14Z",
    art: (
      <g fill="var(--pink)">
        <path d="M32 28c9 0 16 6 16 13s-7 11-16 11-16-4-16-11 7-13 16-13Z" />
        <ellipse cx="14" cy="27" rx="6" ry="7" />
        <ellipse cx="50" cy="27" rx="6" ry="7" />
        <ellipse cx="25" cy="15" rx="6" ry="7" />
        <ellipse cx="39" cy="15" rx="6" ry="7" />
      </g>
    ),
  },

  // A small pair of wings.
  wings: {
    cut: "M32 24c-5-9-16-13-25-9 2 11 11 19 22 19Zm0 0c5-9 16-13 25-9-2 11-11 19-22 19Z",
    art: (
      <>
        <path d="M32 24c-5-9-16-13-25-9 2 11 11 19 22 19Z" fill="var(--surface)" />
        <path d="M32 24c5-9 16-13 25-9-2 11-11 19-22 19Z" fill="var(--surface)" />
        <g fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round">
          <path d="M12 20c5 4 9 8 12 13M19 17c4 4 7 8 10 13" />
          <path d="M52 20c-5 4-9 8-12 13M45 17c-4 4-7 8-10 13" />
        </g>
      </>
    ),
  },

  // A cat curled up asleep, tail around its paws.
  cat: {
    cut: "M8 44c0-13 11-22 24-22s24 8 24 20c0 7-5 11-13 11H19c-7 0-11-3-11-9ZM14 28 11 12l14 7ZM36 23l5-12 5 13Z",
    art: (
      <>
        <path d="M14 28 11 12l14 7Z" fill="var(--ink)" />
        <path d="M36 23l5-12 5 13Z" fill="var(--ink)" />
        <path d="M8 44c0-13 11-22 24-22s24 8 24 20c0 7-5 11-13 11H19c-7 0-11-3-11-9Z" fill="var(--ink)" />
        {/* tail, curling back over the body */}
        <path
          d="M50 50c7-1 10-6 8-10s-9-3-9 1"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* inner ears */}
        <path d="M15 25 13 17l6 3Z" fill="var(--pink)" />
        <path d="M39 21l2-6 2 7Z" fill="var(--pink)" />
        {/* closed eyes, nose, whiskers */}
        <g stroke="var(--surface)" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M18 36c2 2.5 5 2.5 7 0" />
          <path d="M34 36c2 2.5 5 2.5 7 0" />
        </g>
        <path d="M28 41l3 2-3 2" fill="none" stroke="var(--pink)" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
};

interface StickerProps {
  name: StickerName;
  /** Rendered size in px. */
  size?: number;
  /** Tilt, also used as the resting angle of the float animation. */
  tilt?: number;
  /** Entrance delay, in ms, so a group lands one piece at a time. */
  delay?: number;
  /** Set false for the quieter stickers outside the hero. */
  animate?: boolean;
  className?: string;
}

/**
 * Purely decorative, so it is hidden from assistive technology and never
 * takes pointer events - a sticker must not sit between a visitor and a
 * price or a button.
 */
export function Sticker({
  name,
  size = 56,
  tilt = 0,
  delay = 0,
  animate = true,
  className,
}: StickerProps) {
  // Stickers are the jelly theme's own language. Under the other themes the
  // component renders nothing, so switching THEME really does restore them.
  if (THEME !== "jelly") return null;

  const art = ART[name];

  return (
    <span
      aria-hidden
      className={clsx("pointer-events-none inline-block select-none", className)}
      style={
        {
          "--tilt": `${tilt}deg`,
          // With the pop running, the tilt is the animation's own end state;
          // without it, nothing else would apply the angle.
          transform: animate ? undefined : `rotate(${tilt}deg)`,
        } as React.CSSProperties
      }
    >
      <span
        className={clsx(
          "block",
          // Two animations in sequence: the pop lands it, the float keeps it
          // breathing. Both are turned off by the reduced-motion rule in
          // globals.css, which leaves the sticker at its resting angle.
          animate && "animate-sticker-pop",
        )}
        style={{ animationDelay: delay ? `${delay}ms` : undefined }}
      >
        <span className={clsx("block", animate && "animate-sticker-float")}>
          <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            focusable="false"
            style={{ filter: "drop-shadow(0 4px 6px rgb(var(--shade) / .28))" }}
          >
            <path d={art.cut} {...CUT} />
            {art.art}
            <path
              d={art.cut}
              fill="none"
              stroke="var(--line)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}
