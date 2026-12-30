import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowRight, ExternalLink, BookOpen } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { Reveal } from "@/components/ui/Reveal";
import { NewsletterCTA } from "@/components/NewsletterCTA";
import { BlogCard } from "@/components/BlogCard";
import { ArticleBlock, headingId } from "@/components/blog/ArticleBlock";
import { RichText } from "@/components/blog/RichText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_POSTS, getPost, relatedPosts } from "@/data/blog";
import { SITE } from "@/data/site";
import { MAX_DESCRIPTION, clip, metaTitle } from "@/lib/meta";

/** "2026-12-29" -> "Dec 29, 2026", the way the posts write their dates. */
const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Post not found" };
  const image = post.heroImage ?? SITE.avatar;
  const description = clip(post.description ?? post.excerpt, MAX_DESCRIPTION);
  return {
    title: metaTitle(post.metaTitle ?? post.title),
    description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: `${SITE.url}/blog/${post.slug}/`,
      publishedTime: post.isoDate ?? post.date,
      modifiedTime: post.updated ?? post.isoDate,
      images: [{ url: image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [image],
    },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = relatedPosts(post);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description ?? post.excerpt,
    datePublished: post.isoDate ?? post.date,
    dateModified: post.updated ?? post.isoDate ?? post.date,
    articleSection: post.tag,
    inLanguage: "en",
    image: [post.heroImage ?? SITE.avatar],
    author: { "@type": "Organization", name: SITE.shop, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: SITE.avatar },
    },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}/`,
    ...(post.keywords ? { keywords: post.keywords.join(", ") } : {}),
    ...(post.sources ? { citation: post.sources.map((s) => s.href) } : {}),
  };
  const headings = post.body.flatMap((b) => (b.heading ? [b.heading] : []));

  return (
    <>
      <JsonLd data={articleLd} />
      <Nav />
      <main>
        <article>
          <header className="relative isolate overflow-hidden pb-8 pt-36 md:pt-44">
            <AuroraBackground />
            <div className="container-page !max-w-3xl">
              <Reveal>
                <Breadcrumbs
                  trail={[
                    { name: "Blog", path: "/blog/" },
                    { name: post.title, path: `/blog/${post.slug}/` },
                  ]}
                />
                <div className="mt-6 flex items-center gap-3 text-xs text-muted">
                  <span className="rounded-full border border-subtle bg-lavender/10 px-2.5 py-1 font-bold text-ink">
                    {post.tag}
                  </span>
                  {post.updated ? (
                    <span>
                      Updated <time dateTime={post.updated}>{longDate(post.updated)}</time>
                    </span>
                  ) : (
                    <time dateTime={post.isoDate}>{post.date}</time>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} /> {post.readingTime}
                  </span>
                </div>
                <h1 className="mt-5 text-balance text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-tight text-heading">
                  {post.title}
                </h1>
                {!post.answer && <p className="mt-5 text-lg text-body">{post.excerpt}</p>}
                {post.answer && (
                  <div className="mt-6 rounded-2xl border border-lavender/30 bg-surface p-6 shadow-card">
                    <p className="text-sm font-bold text-lavender">Quick answer</p>
                    <p className="mt-2 text-lg leading-relaxed text-heading">
                      <RichText text={post.answer} />
                    </p>
                  </div>
                )}
              </Reveal>
            </div>
          </header>

          <div className="container-page !max-w-3xl pb-16">
            {post.faq && headings.length > 3 && (
              <nav aria-label="On this page" className="mb-10 mt-2">
                <p className="text-sm font-bold text-heading">On this page</p>
                <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {headings.map((h) => (
                    <li key={h}>
                      <a
                        href={`#${headingId(h)}`}
                        className="text-body underline decoration-lavender/40 underline-offset-4 transition-colors hover:text-lavender"
                      >
                        {h}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="prose-cozy mt-4 flex flex-col gap-8">
              {post.body.map((block, i) => (
                <Reveal key={i} delay={0.04}>
                  <ArticleBlock block={block} />
                </Reveal>
              ))}
            </div>

            {post.faq && (
              <section className="mt-12">
                <h2 className="text-xl font-bold text-heading md:text-2xl">Common questions</h2>
                <dl className="mt-5 flex flex-col gap-6">
                  {post.faq.map((f) => (
                    <div key={f.question}>
                      <dt className="text-lg font-bold text-heading">{f.question}</dt>
                      <dd className="mt-1.5 text-[17px] leading-relaxed text-body">
                        <RichText text={f.answer} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Primary call-to-action - drive readers to the shop / Etsy */}
            {post.cta && (
              <Reveal>
                <div className="mt-12 overflow-hidden rounded-2xl border border-lavender/30 bg-gradient-to-br from-surface-2 to-surface p-7 shadow-card">
                  <h2 className="text-xl font-extrabold text-heading md:text-2xl">
                    {post.cta.heading}
                  </h2>
                  <p className="mt-2 max-w-2xl text-body">{post.cta.text}</p>
                  {/^https?:/i.test(post.cta.href) ? (
                    <a
                      href={post.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-ink-sm transition-transform hover:-translate-y-0.5"
                    >
                      {post.cta.label} <ExternalLink size={15} />
                    </a>
                  ) : (
                    <Link
                      href={post.cta.href}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-ink-sm transition-transform hover:-translate-y-0.5"
                    >
                      {post.cta.label} <ArrowRight size={15} />
                    </Link>
                  )}
                </div>
              </Reveal>
            )}

            {post.sources && (
              <section className="mt-10">
                <h2 className="text-lg font-bold text-heading">Sources</h2>
                <p className="mt-1 text-sm text-muted">
                  Checked by {SITE.shop} on{" "}
                  {longDate(post.updated ?? post.isoDate ?? post.date)}.
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {post.sources.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-body underline decoration-lavender/40 underline-offset-4 transition-colors hover:text-lavender"
                      >
                        {s.label} <ExternalLink size={13} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Helpful resources */}
            {post.resources && post.resources.length > 0 && (
              <Reveal>
                <section className="mt-10 rounded-2xl border border-subtle bg-surface/40 p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-heading">
                    <BookOpen size={18} className="text-lavender" /> Helpful
                    resources
                  </h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {post.resources.map((r) => {
                      const external = /^https?:/i.test(r.href);
                      return (
                        <li key={r.href}>
                          {external ? (
                            <a
                              href={r.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-body transition-colors hover:text-lavender"
                            >
                              {r.label} <ExternalLink size={13} />
                            </a>
                          ) : (
                            <Link
                              href={r.href}
                              className="inline-flex items-center gap-1.5 text-body transition-colors hover:text-lavender"
                            >
                              {r.label} <ArrowRight size={13} />
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </Reveal>
            )}
          </div>
        </article>

        <div className="container-page !max-w-3xl pb-16">
          <NewsletterCTA />
        </div>

        <section className="section-pad border-t border-subtle pt-16">
          <div className="container-page">
            <h2 className="text-2xl font-extrabold text-heading">
              Keep reading
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06}>
                  <BlogCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
