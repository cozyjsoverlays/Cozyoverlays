import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, MoveDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Sticker, type StickerName } from "@/components/ui/Stickers";
import { HERO_STATS } from "@/data/site";
import { etsyImage } from "@/lib/etsy-image";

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

/**
 * Stickers around the rim.
 *
 * The pinned art already fills the left and right edges of the headline
 * block, so these go in the only places that are genuinely empty: outside
 * that block entirely (the `-inset-x-16` layer below), and in the strip
 * above and below it. Each one names the width it needs - the side stickers
 * only appear once there is room beside the art for them to stand clear.
 *
 * All of them are aria-hidden and pointer-events-none, so even where one
 * passes near a card it can never cover a price or swallow a click.
 */
const HERO_STICKERS: {
  name: StickerName;
  at: string;
  size: number;
  tilt: number;
  delay: number;
}[] = [
  // outside the art, left and right
  { name: "star", at: "left-0 top-[16%] hidden xl:block", size: 44, tilt: -12, delay: 120 },
  { name: "capsule", at: "left-2 top-[58%] hidden xl:block", size: 38, tilt: 16, delay: 300 },
  { name: "bubble", at: "right-0 top-[14%] hidden xl:block", size: 48, tilt: 9, delay: 200 },
  { name: "paw", at: "right-2 top-[60%] hidden xl:block", size: 36, tilt: -14, delay: 380 },
  // the clear strip above the block, between the two top cards
  { name: "dpad", at: "left-[30%] -top-5 hidden sm:block", size: 34, tilt: 11, delay: 460 },
  { name: "bandage", at: "right-[30%] -top-6 hidden sm:block", size: 36, tilt: -18, delay: 540 },
  // ...and the clear strip below it, between the two bottom cards
  { name: "wings", at: "left-[28%] -bottom-3 hidden lg:block", size: 40, tilt: 4, delay: 620 },
];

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
                    src={etsyImage(shot.src, "small")}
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

          </div>

          {/* Stickers. The layer is wider than the block it sits on, so the
              side stickers land outside the pinned art rather than across it. */}
          <div className="pointer-events-none absolute -inset-x-16 inset-y-0 z-20">
            {HERO_STICKERS.map((s) => (
              <span key={s.name} className={`absolute ${s.at}`}>
                <Sticker name={s.name} size={s.size} tilt={s.tilt} delay={s.delay} />
              </span>
            ))}
          </div>

          {/* Headline column, held clear of the pinned art. */}
          <div className="relative mx-auto max-w-[20rem] px-0 text-center sm:max-w-[20rem] lg:max-w-[33rem]">
            <span className="label inline-flex items-center gap-2 rounded-full border-3 border-ink bg-surface px-4 py-1.5 text-ink shadow-ink-sm">
              <Star size={13} className="fill-burgundy text-burgundy" />
              4.9 · 1.6K+ streamers
            </span>

            <span className="load-pill mt-4 flex items-center justify-center gap-2 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-muted">
              Loading
              <span aria-hidden className="load-pill__track">
                <span className="load-pill__fill" />
              </span>
            </span>

            <h1 className="display mt-7 text-balance text-[clamp(2.1rem,7vw,4.2rem)]">
              {/* The spaces are invisible on screen; without them the heading
                  reads "CozyOverlaysfor your stream" to search engines and
                  screen readers. */}
              <span className="text-3d block">Cozy</span>{" "}
              <span className="text-3d-accent mt-1 block">Overlays</span>{" "}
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
