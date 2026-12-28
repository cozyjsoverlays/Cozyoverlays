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
        display: ["var(--font-bodoni)", "Georgia", "serif"],
      },
      borderWidth: {
        3: "3px",
      },
      boxShadow: {
        // Hard offset shadows instead of glows - this style has no blur.
        ink: "4px 4px 0 0 #15101C",
        "ink-lg": "7px 7px 0 0 #15101C",
        "ink-sm": "2px 2px 0 0 #15101C",
        card: "4px 4px 0 0 #15101C",
        "card-hover": "7px 7px 0 0 #15101C",
        glow: "4px 4px 0 0 #15101C",
        "glow-pink": "4px 4px 0 0 #7B2342",
        "glow-cyan": "4px 4px 0 0 #6B4E9E",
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
