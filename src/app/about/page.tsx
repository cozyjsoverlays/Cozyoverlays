import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TextSections } from "@/components/TextSections";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Button } from "@/components/ui/Button";
import { ABOUT, SITE } from "@/data/site";
import { ABOUT_FACTS, TEXT_PAGES, textPageLd } from "@/data/text-pages";

const PAGE = TEXT_PAGES.about;

export const metadata: Metadata = {
  title: { absolute: "About CozyOverlays · Who Draws the Packs" },
  description: PAGE.description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: PAGE.title,
    description: PAGE.description,
    url: SITE.url + PAGE.path,
    images: [{ url: ABOUT.image.src, alt: ABOUT.image.alt }],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={textPageLd("AboutPage", PAGE)} />
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-10 pt-32 md:pt-40">
          <AuroraBackground />
          <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <Breadcrumbs trail={[{ name: "About", path: PAGE.path }]} />
              <h1 className="title-pop mt-5 text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold leading-tight text-heading">
                About <span className="gradient-text">CozyOverlays</span>
              </h1>
              <p className="mt-5 text-lg text-body">{PAGE.lead}</p>
            </div>
            <Image
              src={ABOUT.image.src}
              alt={ABOUT.image.alt}
              width={1500}
              height={1080}
              priority
              className="h-auto w-full rounded-3xl shadow-card"
            />
          </div>
        </section>

        <div className="container-page">
          <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {ABOUT_FACTS.map((f) => (
              <div
                key={f.label}
                className="flex flex-col-reverse justify-end rounded-2xl border border-subtle bg-surface p-5 text-center"
              >
                <dt className="mt-1 text-sm text-body">{f.label}</dt>
                <dd className="text-2xl font-extrabold text-heading md:text-3xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="container-page flex !max-w-3xl flex-col gap-10 py-14 md:py-20">
          <TextSections sections={PAGE.sections} />
          <div className="flex flex-wrap gap-4">
            <Button href="/shop/">
              Find your pack <ArrowRight size={16} />
            </Button>
            <Button href="/contact/" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
