"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Star, ArrowRight, MoveDown, Heart, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HERO_STATS } from "@/data/site";

/**
 * Collage hero: a headline set in the display didone, with product art pinned
 * around it like stickers on a grid-paper page.
 *
 * The art is real catalog work passed in by the page, not decoration - the
 * first thing a visitor sees should be something they can actually buy.
 */

export interface HeroShot {
  src: string;
  alt: string;
  href: string;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/** Where each shot is pinned, and how far it is tilted. */
const SLOTS = [
  "absolute -left-2 top-[4%] w-[23%] -rotate-6 lg:w-[20%]",
  "absolute -right-2 top-0 w-[21%] rotate-[7deg] lg:w-[18%]",
  "absolute bottom-0 left-[1%] w-[20%] rotate-[5deg] lg:w-[18%]",
  "absolute -right-1 bottom-[2%] w-[24%] -rotate-[4deg] lg:w-[21%]",
];

export function Hero({ shots = [] }: { shots?: HeroShot[] }) {
  const reduce = useReducedMotion();
  const variants = reduce ? undefined : container;
  const pinned = shots.slice(0, SLOTS.length);

  return (
    <section id="top" className="relative isolate overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="container-page">
        <motion.div
          className="relative mx-auto max-w-5xl pb-4"
          variants={variants}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
        >
          {/* Pinned art. Hidden on small screens, where there is no room
              around the headline and it would only crowd the text. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
            {pinned.map((shot, i) => (
              <motion.div
                key={shot.src}
                variants={reduce ? undefined : item}
                className={SLOTS[i]}
              >
                <div className="overflow-hidden rounded-xl border-3 border-ink bg-surface p-1.5 shadow-ink">
                  <Image
                    src={shot.src}
                    alt=""
                    width={300}
                    height={300}
                    sizes="(max-width: 768px) 30vw, 260px"
                    className="aspect-square w-full rounded-lg object-cover"
                    priority={i < 2}
                  />
                </div>
              </motion.div>
            ))}

            {/* Chat-bubble stickers, the small punctuation of this style. */}
            <span className="absolute left-[21%] top-[26%] hidden h-10 w-10 place-items-center rounded-xl border-3 border-ink bg-blue text-ink shadow-ink-sm lg:grid">
              <Heart size={18} className="fill-pink" />
            </span>
            <span className="absolute right-[20%] top-[46%] hidden h-10 w-10 place-items-center rounded-xl border-3 border-ink bg-pink text-ink shadow-ink-sm lg:grid">
              <ThumbsUp size={18} />
            </span>
          </div>

          {/* Headline column, held clear of the pinned art. */}
          <div className="relative mx-auto max-w-xl px-0 text-center sm:px-[13%] lg:px-[16%]">
            <motion.div variants={reduce ? undefined : item}>
              <span className="label inline-flex items-center gap-2 rounded-full border-3 border-ink bg-surface px-4 py-1.5 text-ink shadow-ink-sm">
                <Star size={13} className="fill-burgundy text-burgundy" />
                4.9 · 973+ streamers
              </span>
            </motion.div>

            <motion.h1
              variants={reduce ? undefined : item}
              className="display mt-6 text-balance text-[clamp(2.9rem,9vw,5.5rem)] uppercase text-ink"
            >
              Cozy
              <br />
              <span className="display-italic block normal-case text-lavender">
                overlays
              </span>
              <span className="mt-3 block text-[0.24em] font-extrabold uppercase tracking-[0.22em] text-ink">
                for your stream
              </span>
            </motion.h1>

            <motion.p
              variants={reduce ? undefined : item}
              className="mx-auto mt-6 max-w-md text-pretty text-base text-body"
            >
              Animated packs for Twitch, Kick, TikTok &amp; YouTube. Screens, alerts, panels
              &amp; emotes, ready to drop into OBS in minutes.
            </motion.p>

            <motion.div
              variants={reduce ? undefined : item}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Button href="/shop">
                Shop packs <ArrowRight size={16} />
              </Button>
              <Button href="/free-pack" variant="secondary">
                Free pack <MoveDown size={16} />
              </Button>
            </motion.div>
          </div>

        </motion.div>

        <motion.ul
          variants={variants}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2.5"
        >
          {HERO_STATS.map((stat) => (
            <motion.li
              key={stat}
              variants={reduce ? undefined : item}
              className="rounded-full border-3 border-ink bg-surface px-4 py-1.5 text-xs font-bold text-ink"
            >
              {stat}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
