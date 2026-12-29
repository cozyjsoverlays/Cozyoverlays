/** A word with a hand-drawn line under it, for section titles. */
export function Underlined({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        viewBox="0 0 120 16"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
        className="absolute -bottom-3 left-0 h-3.5 w-full text-pink"
      >
        <path
          d="M3 11C30 4 66 2 96 3 70 5 48 8 34 13c22-5 52-8 83-6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
