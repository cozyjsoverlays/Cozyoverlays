import Image from "next/image";
import { ABOUT_CHIPS } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

/** The shop's own Etsy banner: the mascot beside twelve of the packs. */
const BANNER =
  "https://i.etsystatic.com/61635066/r/isbl/8d9210/86069653/isbl_1200x300.86069653_m8kfwcmf.jpg";

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="title-pop text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-heading">
            Who <span className="gradient-text">are we?</span>
          </h2>
          <div className="mt-5 space-y-4 text-base text-body md:text-lg">
            <p>
              CozyJsStudio is a tiny independent studio obsessed with one thing: making streams
              feel warm. Every pack starts as its own little world and becomes a living, animated
              overlay that looks like it belongs to you.
            </p>
            <p>
              Since 2025 we&apos;ve shipped hundreds of packs to streamers all over the world,
              with Etsy Star Seller status and a 4.9-star average from real creators. Take a
              ready-made pack or ask for one built around your own mascot: the files drop straight
              into OBS, and we answer your messages.
            </p>
          </div>
          <ul className="mt-7 flex flex-wrap justify-center gap-2">
            {ABOUT_CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-subtle bg-surface/60 px-3.5 py-1.5 text-sm font-medium text-body"
              >
                {chip}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card sm:aspect-[4/1]">
            <Image
              src={BANNER}
              alt="CozyJsStudio's purple cat-girl mascot next to twelve animated stream overlay packs"
              fill
              className="object-cover object-left"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
