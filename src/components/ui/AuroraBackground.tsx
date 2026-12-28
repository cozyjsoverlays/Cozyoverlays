interface AuroraBackgroundProps {
  /** Adds the second pair of blocks, for full-height pages. */
  intense?: boolean;
}

/**
 * Soft colour wash behind a page.
 *
 * This used to be drifting, blurred aurora blobs, which worked on the old dark
 * theme. On cream paper they read as grubby smudges, so it is now flat tinted
 * blocks at low opacity - the same colours, in the language of the rest of the
 * design. Kept as one component because a dozen pages render it.
 */
export function AuroraBackground({ intense = false }: AuroraBackgroundProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[12%] -top-[14%] h-[34vw] w-[34vw] rotate-12 rounded-[28%] bg-pink/25" />
      <div className="absolute -right-[10%] top-[18%] h-[28vw] w-[28vw] -rotate-6 rounded-[32%] bg-blue/25" />
      {intense && (
        <>
          <div className="absolute -bottom-[10%] left-[22%] h-[30vw] w-[30vw] rotate-3 rounded-[30%] bg-lavender/15" />
          <div className="absolute -right-[6%] bottom-[6%] h-[22vw] w-[22vw] -rotate-12 rounded-[34%] bg-pink/20" />
        </>
      )}
    </div>
  );
}
