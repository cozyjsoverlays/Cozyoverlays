import type { Config } from "tailwindcss";

/**
 * Every colour here is a CSS variable, not a literal.
 *
 * The variables are defined twice in globals.css - once per theme - and the
 * active set is chosen by `data-theme` on <html>, which comes from the single
 * `THEME` constant in src/data/site.ts. Switching that constant restyles the
 * whole site; no component needs to change.
 *
 * Channels are stored space-separated ("253 230 234") rather than as hex so
 * that Tailwind's opacity modifiers - bg-pink/25, border-lavender/40 - keep
 * working. There are around 150 of those in the codebase.
 */

/** rgb(var(--c-x) / <alpha-value>) - the form Tailwind needs for `/40`. */
const c = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surfaces
        // Named 'paper', not 'base': Tailwind already ships `text-base` as a
        // font size, so a colour by that name silently tints every element
        // that asks for 1rem text.
        paper: c("paper"),
        surface: c("surface"),
        "surface-2": c("surface-2"),

        // Ink. This is the text colour; the *border* colour of the same name
        // is overridden below, because in the jelly theme outlines are a soft
        // line rather than the text colour.
        ink: c("ink"),

        // Accents. The names are historical and stay semantic.
        lavender: c("lavender"),
        pink: c("pink"),
        burgundy: c("burgundy"),
        blue: c("blue"),
        cyan: c("cyan"),
        warm: c("warm"),

        // The one extra accent, used sparingly.
        plum: c("plum"),

        // The keyline colour, for the few places that need it as a fill.
        line: c("line"),

        // Filled controls. A theme decides both halves together, so a button
        // can never end up with unreadable text when the palette changes.
        primary: c("primary"),
        "on-primary": c("on-primary"),

        // Text that sits on a bright accent block rather than on the page.
        // On a light theme it equals the ink; on the dark theme it inverts.
        "on-accent": c("on-accent"),

        // Text
        heading: c("heading"),
        body: c("body"),
        muted: c("muted"),
      },

      borderColor: {
        // `border-ink` is on almost every raised element. Pointing it at its
        // own variable lets the jelly theme draw a thin #D9668A keyline while
        // `text-ink` stays the dark berry it needs to be for contrast.
        ink: c("line"),
        subtle: "var(--border-subtle)",
      },

      borderWidth: {
        // The collage theme wants a heavy 3px outline, the jelly theme a thin
        // one. Same utility, different weight per theme.
        3: "var(--w-edge, 3px)",
      },

      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        // Bound by the active theme's font loader in layout.tsx.
        display: ["var(--font-display)", "Georgia", "serif"],
      },

      boxShadow: {
        // Whole recipes live in CSS so a theme can change their *shape*, not
        // only their colour: the collage theme is a hard offset lip, the
        // jelly theme a white sticker ring over a soft pink blur.
        "ink-sm": "var(--sh-sm)",
        ink: "var(--sh)",
        "ink-lg": "var(--sh-lg)",
        card: "var(--sh)",
        "card-hover": "var(--sh-lg)",
        glow: "var(--sh)",
        "glow-pink": "var(--sh-pink)",
        "glow-cyan": "var(--sh-cyan)",
      },

      backgroundImage: {
        "accent-gradient": "var(--accent-gradient)",
      },

      keyframes: {
        // Ticker strips.
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        // Stickers settling into place.
        "tilt-in": {
          from: { opacity: "0", transform: "rotate(0deg) translateY(14px)" },
          to: { opacity: "1", transform: "rotate(var(--tilt, -3deg))" },
        },
        // A sticker landing on the page: overshoots, then settles.
        "sticker-pop": {
          "0%": { opacity: "0", transform: "scale(.4) rotate(var(--tilt, 0deg))" },
          "65%": { opacity: "1", transform: "scale(1.14) rotate(var(--tilt, 0deg))" },
          "100%": { opacity: "1", transform: "scale(1) rotate(var(--tilt, 0deg))" },
        },
        // ...and then breathing, so the collage never looks pasted down.
        "sticker-float": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-7px) rotate(1.5deg)" },
        },
        // Charms on their strings under the header.
        swing: {
          "0%, 100%": { transform: "rotate(calc(var(--swing, 6deg) * -1))" },
          "50%": { transform: "rotate(var(--swing, 6deg))" },
        },
        // The hero's loading pill. Runs once, purely decorative.
        "load-fill": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-150%)" },
          "100%": { transform: "translateX(150%)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        // Kept so older components that reference them still compile.
        "aurora-1": {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(6%, -5%) scale(1.1)" },
        },
        "aurora-2": {
          "0%, 100%": { transform: "translate(0,0) scale(1.05)" },
          "50%": { transform: "translate(-8%, 5%) scale(0.95)" },
        },
        "aurora-3": {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(4%, 4%) scale(1.15)" },
        },
        float: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "10%, 90%": { opacity: "0.8" },
          "100%": { transform: "translateY(-120vh)", opacity: "0" },
        },
      },

      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
        "marquee-reverse": "marquee-reverse 38s linear infinite",
        "tilt-in": "tilt-in .5s cubic-bezier(.2,.9,.3,1.2) both",
        "sticker-pop": "sticker-pop .5s cubic-bezier(.2,.9,.3,1.3) both",
        "sticker-float": "sticker-float 5.5s ease-in-out infinite",
        swing: "swing 3.4s ease-in-out infinite",
        "load-fill": "load-fill .85s cubic-bezier(.3,.8,.4,1) both",
        shimmer: "shimmer 1.2s ease-out",
        "gradient-pan": "gradient-pan 6s ease infinite",
        "aurora-1": "aurora-1 22s ease-in-out infinite",
        "aurora-2": "aurora-2 26s ease-in-out infinite",
        "aurora-3": "aurora-3 30s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
