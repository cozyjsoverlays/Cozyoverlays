/**
 * The night the footer ends on: a lit cottage, pines, and a cat in a gaming
 * headset watching the moon. It is the shop's own product turned on itself -
 * every pack has an "Ending" screen, and this is the site's.
 *
 * Drawn as one SVG so it costs no image request. On narrow screens the frame
 * crops to its middle, so everything that matters sits between x=450 and 990.
 */

const STARS: [x: number, y: number, r: number][] = [
  [48, 40, 1.4], [120, 88, 1], [205, 28, 1.7], [282, 72, 1.1], [350, 34, 1],
  [418, 96, 1.4], [470, 26, 1.1], [528, 66, 1.7], [596, 22, 1], [648, 84, 1.2],
  [702, 40, 1.6], [768, 74, 1], [826, 24, 1.3], [872, 92, 1], [1012, 34, 1.5],
  [1064, 80, 1], [1120, 22, 1.2], [1188, 58, 1.7], [1252, 30, 1], [1304, 76, 1.3],
  [1362, 38, 1.1], [1410, 84, 1.5],
];

/** Pines stand on the hill of the same colour, so their feet disappear in it. */
const PINE =
  "M0 -66 L13 -42 H7 L19 -21 H9 L24 4 H-24 L-9 -21 H-19 L-7 -42 H-13 Z";
const MID_PINES: [x: number, y: number, s: number][] = [
  [58, 210, 0.9], [102, 202, 0.66], [396, 210, 0.7], [430, 212, 0.95],
  [622, 204, 0.85], [656, 200, 0.6], [1088, 200, 0.95], [1126, 206, 0.7],
  [1336, 206, 0.9], [1376, 200, 0.68],
];
const NEAR_PINES: [x: number, y: number, s: number][] = [
  [176, 266, 1.35], [238, 262, 0.95], [1236, 274, 1.3], [1298, 282, 0.95],
];

export function FooterScene() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      className="block h-[clamp(220px,22vw,400px)] w-full overflow-visible"
    >
      <defs>
        <radialGradient id="fs-moon-glow">
          <stop offset="0.2" stopColor="#FFD9F3" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#FFD9F3" stopOpacity="0.12" />
          <stop offset="1" stopColor="#FFD9F3" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fs-window-glow">
          <stop offset="0" stopColor="#FF6BD6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF6BD6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g fill="#F0ECFA">
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity={0.35 + r * 0.3} />
        ))}
      </g>

      <circle cx="930" cy="64" r="130" fill="url(#fs-moon-glow)" />
      <circle cx="930" cy="64" r="34" fill="#FFE9F8" />
      <g fill="#F3CDE9">
        <circle cx="919" cy="55" r="6" />
        <circle cx="940" cy="74" r="8" />
        <circle cx="942" cy="50" r="3.5" />
      </g>

      {/* Three hills, darker as they come closer */}
      <path
        fill="#5B2B85"
        d="M0 170 C170 120 320 135 450 160 S720 95 880 128 S1190 85 1440 148 V320 H0 Z"
      />
      {/* The cottage, drawn before the hill it stands on so the hill covers
          its foot */}
      <circle cx="540" cy="190" r="62" fill="url(#fs-window-glow)" />
      <g transform="translate(540 208)">
        <g fill="#1D0F3A">
          <path d="M20 -56 h9 v22 h-9 Z" />
          <path d="M-42 -32 L0 -64 L42 -32 Z" />
          <path d="M-32 -34 H32 V4 H-32 Z" />
        </g>
        <g fill="#FFD9F3">
          <rect x="-23" y="-25" width="17" height="15" rx="1.5" />
          <path d="M6 4 V-16 a7.5 7.5 0 0 1 15 0 V4 Z" />
          <circle cx="0" cy="-45" r="4" />
        </g>
        <path stroke="#1D0F3A" strokeWidth="1.8" d="M-14.5 -25 v15 M-23 -17.5 h17" />
      </g>

      <g fill="#371A5C">
        <path d="M0 222 C200 168 380 214 560 204 S860 158 1040 190 S1300 214 1440 178 V320 H0 Z" />
        {MID_PINES.map(([x, y, s]) => (
          <path key={x} d={PINE} transform={`translate(${x} ${y}) scale(${s})`} />
        ))}
      </g>

      <g fill="#0D0814">
        <path d="M0 282 C240 244 430 262 640 256 S1000 236 1180 262 S1380 282 1440 268 V320 H0 Z" />
        {NEAR_PINES.map(([x, y, s]) => (
          <path key={x} d={PINE} transform={`translate(${x} ${y}) scale(${s})`} />
        ))}
      </g>

      {/* The cat, seen from behind, headset on */}
      <g transform="translate(772 254) scale(1.15)">
        <path
          className="footer-cat-tail"
          fill="none"
          stroke="#0D0814"
          strokeWidth="6.5"
          strokeLinecap="round"
          d="M14 -2 C32 2 42 -8 36 -24"
        />
        <g fill="#0D0814">
          <path d="M-21 4 C-25 -22 -14 -38 0 -38 C14 -38 25 -22 21 4 Z" />
          <circle cx="0" cy="-47" r="14" />
          <path d="M-13.5 -50 L-12.5 -69 L-1 -59 Z" />
          <path d="M13.5 -50 L12.5 -69 L1 -59 Z" />
        </g>
        <path
          fill="none"
          stroke="#FF6BD6"
          strokeWidth="3.4"
          d="M-15 -46 A15 15.5 0 0 1 15 -46"
        />
        <g fill="#FF6BD6">
          <rect x="-19.5" y="-52" width="7" height="13" rx="3.5" />
          <rect x="12.5" y="-52" width="7" height="13" rx="3.5" />
        </g>
      </g>
    </svg>
  );
}
