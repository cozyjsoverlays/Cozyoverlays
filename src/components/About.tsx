import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * "Who are we?": one big picture, then the shop's story in short lists. The
 * picture is a drawing of the shop's own mascot at work; the pack on her
 * screen is a real one.
 */
export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="title-pop text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-heading">
            Who <span className="gradient-text">are we?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mx-auto mt-8 max-w-3xl">
          <Image
            src={ABOUT.image.src}
            alt={ABOUT.image.alt}
            width={1500}
            height={1080}
            sizes="(max-width: 800px) 100vw, 768px"
            className="h-auto w-full rounded-3xl shadow-card"
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-4xl text-base text-body md:text-lg">
          <p>{ABOUT.intro}</p>
          {ABOUT.groups.map((group) => (
            <div key={group.title} className="mt-8">
              <h3 className="text-xl font-extrabold text-heading md:text-2xl">{group.title}</h3>
              <ul className="mt-4 list-disc space-y-3 pl-6 marker:text-lavender">
                {group.points.map((point) => (
                  <li key={point.name}>
                    <strong className="font-bold text-heading">{point.name}:</strong> {point.text}
                    {point.link && (
                      <>
                        {" "}
                        <Link
                          href={point.link.href}
                          className="font-semibold text-lavender underline underline-offset-4 hover:text-heading"
                        >
                          {point.link.label}
                        </Link>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-8">{ABOUT.closing}</p>
          <div className="mt-7 flex justify-center">
            <Button href="/shop/">
              Find your pack <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
