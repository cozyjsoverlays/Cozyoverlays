import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TextSections } from "@/components/TextSections";
import { EtsyIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { SITE } from "@/data/site";
import { TEXT_PAGES, textPageLd } from "@/data/text-pages";
import { SHARE_IMAGE } from "@/lib/meta";

const PAGE = TEXT_PAGES.contact;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: `${PAGE.title} · ${SITE.name}`,
    description: PAGE.description,
    url: SITE.url + PAGE.path,
    images: [SHARE_IMAGE],
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={textPageLd("ContactPage", PAGE)} />
      <Nav />
      <main>
        <section className="relative isolate overflow-hidden pb-12 pt-32 md:pt-40">
          <AuroraBackground />
          <div className="container-page !max-w-3xl">
            <Breadcrumbs trail={[{ name: "Contact", path: PAGE.path }]} />
            <h1 className="title-pop mt-5 text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold leading-tight text-heading">
              Contact <span className="gradient-text">us</span>
            </h1>
            <p className="mt-5 text-lg text-body">{PAGE.lead}</p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {PAGE.ways.map((way) => {
                const isMail = way.href.startsWith("mailto:");
                return (
                  <li
                    key={way.name}
                    className="flex flex-col rounded-2xl border border-subtle bg-surface p-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-lavender">
                      {isMail ? <Mail size={20} aria-hidden /> : <EtsyIcon className="h-5 w-5" />}
                    </span>
                    <h2 className="mt-4 text-lg font-extrabold text-heading">{way.name}</h2>
                    <p className="mt-2 flex-1 text-body">{way.text}</p>
                    <a
                      href={way.href}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      className="mt-4 break-words font-bold text-lavender underline underline-offset-4 hover:text-heading"
                    >
                      {way.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <div className="container-page flex !max-w-3xl flex-col gap-10 pb-20">
          <TextSections sections={PAGE.sections} />
        </div>
      </main>
      <Footer />
    </>
  );
}
