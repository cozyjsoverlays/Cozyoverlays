import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Collage palette ────────────────────────────────────────────────
        // Cream paper, heavy black ink, flat blocks of purple/pink/burgundy/
        // blue. The names stay semantic so every component keeps working.

        // Paper
        // Named 'paper', not 'base': Tailwind already ships `text-base` as a
        // font size, so a colour by that name silently tints every element
        // that asks for 1rem text.
        paper: "#F7F2E4", // cream page
        surface: "#FFFDF6", // card paper, a shade lighter than the page
        "surface-2": "#EFE7D3", // recessed / alternating blocks

        // Ink. Everything is outlined, so this earns its own token.
        ink: "#15101C",

        // Accents
        lavender: "#6B4E9E", // purple - primary
        pink: "#F291C4", // pink - the loud one
        burgundy: "#7B2342", // deep berry, for prices and emphasis
        blue: "#8E9BD8", // periwinkle blocks
        cyan: "#8E9BD8", // alias: older components ask for cyan
        warm: "#7B2342", // alias: sale badges and prices

        // Text
        heading: "#15101C",
        body: "#3B3243",
        muted: "#6E6478",
      },
      borderColor: {
        subtle: "rgba(21,16,28,.38)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        display: ["var(--font-cinzel)", "Georgia", "serif"],
      },
      borderWidth: {
        3: "3px",
      },
      boxShadow: {
        // Every raised surface is the same recipe: a solid lip that gives the
        // edge its thickness, a soft ambient shadow underneath, and an inner
        // top highlight so the face looks domed rather than flat.
        "ink-sm":
          "0 3px 0 0 #15101C, 0 5px 10px -3px rgba(21,16,28,.30), inset 0 2px 0 rgba(255,255,255,.45)",
        ink: "0 6px 0 0 #15101C, 0 14px 24px -8px rgba(21,16,28,.34), inset 0 3px 0 rgba(255,255,255,.5)",
        "ink-lg":
          "0 10px 0 0 #15101C, 0 26px 44px -12px rgba(21,16,28,.38), inset 0 3px 0 rgba(255,255,255,.55)",
        card: "0 6px 0 0 #15101C, 0 14px 24px -8px rgba(21,16,28,.30)",
        "card-hover": "0 11px 0 0 #15101C, 0 28px 46px -12px rgba(21,16,28,.38)",
        glow: "0 6px 0 0 #15101C, 0 14px 24px -8px rgba(21,16,28,.34)",
        "glow-pink": "0 6px 0 0 #7B2342, 0 14px 24px -8px rgba(123,35,66,.40)",
        "glow-cyan": "0 6px 0 0 #6B4E9E, 0 14px 24px -8px rgba(107,78,158,.40)",
      },
      backgroundImage: {
        "accent-gradient":
          "linear-gradient(120deg, #6B4E9E 0%, #F291C4 50%, #8E9BD8 100%)",
      },
      keyframes: {
        // Ticker strips - the signature motion of this layout.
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
