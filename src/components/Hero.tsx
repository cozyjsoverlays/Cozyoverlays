import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, MoveDown, Heart, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HERO_STATS } from "@/data/site";

/**
 * Collage hero: a carved Cinzel headline with product art pinned around it
 * like stickers on a grid-paper page.
 *
 * The art is real catalog work passed in by the page, not decoration - the
 * first thing a visitor sees should be something they can actually buy.
 *
 * Deliberately a server component with no entrance animation. The staggered
 * fade this used to run left the headline at opacity 0 whenever the sequence
 * didn't complete, which is a blank hero for the one element that must never
 * be blank. The art still settles in via CSS, which cannot fail open.
 */

export interface HeroShot {
  src: string;
  alt: string;
  href: string;
}

/** Where each shot is pinned, how far it is tilted, and its entrance delay. */
const SLOTS = [
  "absolute -left-2 top-[4%] w-[23%] -rotate-6 lg:w-[20%]",
  "absolute -right-2 top-0 w-[21%] rotate-[7deg] lg:w-[18%]",
  "absolute bottom-0 left-[1%] w-[20%] rotate-[5deg] lg:w-[18%]",
  "absolute -right-1 bottom-[2%] w-[24%] -rotate-[4deg] lg:w-[21%]",
];

export function Hero({ shots = [] }: { shots?: HeroShot[] }) {
  const pinned = shots.slice(0, SLOTS.length);

  return (
    <section id="top" className="relative isolate overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="container-page">
        <div className="relative mx-auto max-w-5xl pb-4">
          {/* Pinned art. Hidden on small screens, where there is no room
              around the headline and it would only crowd the text. */}
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            {pinned.map((shot, i) => (
              <Link
                key={shot.src}
                href={shot.href}
                aria-label={shot.alt}
                className={`${SLOTS[i]} pointer-events-auto transition-transform duration-200 hover:scale-[1.04]`}
              >
                <span className="block overflow-hidden rounded-2xl border-3 border-ink bg-surface p-1.5 shadow-ink">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={300}
                    height={300}
                    sizes="(max-width: 1024px) 24vw, 230px"
                    className="aspect-square w-full rounded-xl object-cover"
                    priority={i < 2}
                  />
                </span>
              </Link>
            ))}

            {/* Chat-bubble stickers, the small punctuation of this style. */}
            <span
              aria-hidden
              className="absolute left-[21%] top-[26%] hidden h-11 w-11 place-items-center rounded-2xl border-3 border-ink bg-blue text-ink shadow-ink-sm lg:grid"
            >
              <Heart size={18} className="fill-pink" />
            </span>
            <span
              aria-hidden
              className="absolute right-[20%] top-[46%] hidden h-11 w-11 place-items-center rounded-2xl border-3 border-ink bg-pink text-ink shadow-ink-sm lg:grid"
            >
              <ThumbsUp size={18} />
            </span>
          </div>

          {/* Headline column, held clear of the pinned art. */}
          <div className="relative mx-auto max-w-xl px-0 text-center sm:px-[13%] lg:px-[16%]">
            <span className="label inline-flex items-center gap-2 rounded-full border-3 border-ink bg-surface px-4 py-1.5 text-ink shadow-ink-sm">
              <Star size={13} className="fill-burgundy text-burgundy" />
              4.9 · 1.6K+ streamers
            </span>

            <h1 className="display mt-7 text-balance text-[clamp(2.3rem,7.5vw,4.6rem)]">
              <span className="text-3d block">Cozy</span>
              <span className="text-3d-accent mt-1 block">Overlays</span>
              <span className="mt-5 block font-sans text-[0.26em] font-extrabold uppercase tracking-[0.3em] text-ink">
                for your stream
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-md text-pretty text-base text-body">
              Animated packs for Twitch, Kick, TikTok &amp; YouTube. Screens, alerts, panels
              &amp; emotes, ready to drop into OBS in minutes.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/shop">
                Shop packs <ArrowRight size={16} />
              </Button>
              <Button href="/free-pack" variant="secondary">
                Free pack <MoveDown size={16} />
              </Button>
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2.5">
          {HERO_STATS.map((stat) => (
            <li
              key={stat}
              className="rounded-full border-3 border-ink bg-surface px-4 py-1.5 text-xs font-bold text-ink shadow-ink-sm"
            >
              {stat}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
