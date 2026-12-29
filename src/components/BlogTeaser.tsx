import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { BLOG_POSTS } from "@/data/blog";
import { etsyImage } from "@/lib/etsy-image";

/** The newest posts, one per picture so the row does not repeat itself. */
const POSTS = (() => {
  const seen = new Set<string>();
  return [...BLOG_POSTS]
    .sort((a, b) => (b.isoDate ?? "").localeCompare(a.isoDate ?? ""))
    .filter((p) => p.heroImage && !seen.has(p.heroImage) && seen.add(p.heroImage))
    .slice(0, 9);
})();

export function BlogTeaser() {
  return (
    <section id="blog" className="section-pad">
      <div className="container-page">
        <Carousel
          label="Blog posts"
          heading={
            <>
              <h2 className="title-pop text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight text-heading">
                Blog <span className="gradient-text">posts</span>
              </h2>
              <Link
                href="/blog"
                className="mt-3 inline-flex items-center gap-2 text-base font-bold text-lavender hover:text-burgundy"
              >
                All articles <ArrowRight size={16} aria-hidden />
              </Link>
            </>
          }
        >
          {POSTS.map((post) => (
            <li key={post.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-2.5rem)/3)]">
              <Link href={`/blog/${post.slug}`} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2">
                  <Image
                    src={etsyImage(post.heroImage!, "card")}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-bold text-heading">
                    {post.tag}
                  </span>
                </span>
                <h3 className="mt-4 line-clamp-2 font-sans text-lg font-bold normal-case leading-snug text-heading group-hover:text-lavender">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {post.date} · {post.readingTime}
                </p>
              </Link>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
