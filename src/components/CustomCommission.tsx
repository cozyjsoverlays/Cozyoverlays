import { Check, Sparkles, ExternalLink } from "lucide-react";
import { LINKS } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Sticker } from "@/components/ui/Stickers";

const FEATURES = [
  "Your character or mascot",
  "Custom color palette",
  "All screens + alerts",
  "Custom emotes",
  "Sub badge set",
  "Panels + overlays",
];

export function CustomCommission() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <Reveal>
          <div className="relative">
            {/* Two stickers, straddling the panel's outer corners. They are on
                this wrapper rather than inside the panel, so the panel keeps
                clipping its own glow blobs. */}
            <span aria-hidden className="pointer-events-none absolute -left-5 -top-6 z-10 hidden lg:block">
              <Sticker name="bandage" size={52} tilt={-14} delay={60} />
            </span>
            <span aria-hidden className="pointer-events-none absolute -bottom-5 -right-4 z-10 hidden lg:block">
              <Sticker name="capsule" size={46} tilt={12} delay={220} />
            </span>

            <div className="relative overflow-hidden rounded-3xl border border-subtle bg-surface p-8 md:p-12">

            <div
              aria-hidden
              className="glow-blob absolute -right-20 -top-20 h-72 w-72 bg-pink opacity-25"
            />
            <div
              aria-hidden
              className="glow-blob absolute -bottom-24 -left-16 h-72 w-72 bg-lavender opacity-20"
            />

            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-subtle bg-surface-2 px-3 py-1.5 text-xs font-bold text-ink">
                  <Sparkles size={14} /> Custom Commission
                </span>
                <h2 className="title-pop mt-5 text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-heading">
                  Need Something{" "}
                  <span className="gradient-text">Unique?</span>
                </h2>
                <p className="mt-4 max-w-md text-base text-body">
                  Want a one-of-a-kind world built around your own character?
                  Commission a fully bespoke animated pack designed from scratch
                  for your channel.
                </p>
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-lg font-semibold text-muted line-through">
                    $399.50
                  </span>
                  <span className="text-4xl font-extrabold text-heading">
                    $99.87
                  </span>
                  <span className="rounded-full bg-pink/15 px-2.5 py-1 text-xs font-bold text-on-accent">
                    -75%
                  </span>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={LINKS.etsyCustom}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-ink-sm transition-transform hover:-translate-y-0.5"
                  >
                    Start a Commission <ExternalLink size={15} />
                  </a>
                  <a
                    href="/custom"
                    className="inline-flex items-center gap-2 rounded-full border border-subtle bg-surface-2 px-6 py-3 text-sm font-bold text-heading hover:border-lavender/40"
                  >
                    Build your brief
                  </a>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li
                    key={f}
                    className="glass flex items-center gap-3 rounded-xl p-4 text-sm font-medium text-body"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lavender/15 text-ink">
                      <Check size={15} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
