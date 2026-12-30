import Image from "next/image";
import Link from "next/link";
import { Youtube, Send, Instagram } from "lucide-react";
import { LINKS, SITE, CONTACT_EMAIL, THEME } from "@/data/site";
import { categoryCounts } from "@/data/categories";
import { getCollection, packsInCollection } from "@/data/collections";
import { getCatalogPacks } from "@/lib/products";
import { XIcon, PinterestIcon, EtsyIcon } from "@/components/icons";
import { FreePackForm } from "@/components/marketing/FreePackForm";
import { FooterScene } from "@/components/FooterScene";
import { etsyImage } from "@/lib/etsy-image";

const SOCIALS = [
  { href: LINKS.twitter, label: "X (Twitter)", icon: <XIcon className="h-[18px] w-[18px]" /> },
  { href: LINKS.instagram, label: "Instagram", icon: <Instagram size={18} /> },
  { href: LINKS.pinterest, label: "Pinterest", icon: <PinterestIcon className="h-[18px] w-[18px]" /> },
  { href: LINKS.youtube, label: "YouTube", icon: <Youtube size={18} /> },
  { href: LINKS.telegram, label: "Telegram", icon: <Send size={18} /> },
  { href: LINKS.etsy, label: "Etsy", icon: <EtsyIcon className="h-[18px] w-[18px]" /> },
];

/** The pack's own name, without the words every pack shares. */
const shortName = (name: string) =>
  name.replace(/\s+(?:Animated|Twitch|Stream|Overlay)\b.*$/i, "") || name;

/**
 * The footer is the site's "Ending" screen: a night scene in both light and
 * dark mode. Setting `data-theme` on the element gives everything inside it
 * the dark palette, so the links and the form need no colours of their own.
 */
export function Footer() {
  const packs = getCatalogPacks();
  const newest = packs.filter((p) => p.isNew && p.image).slice(0, 4);
  // Counts come from the catalog at build time, never from a stored number.
  const browse = categoryCounts((slug) => {
    const c = getCollection(slug);
    return c ? packsInCollection(packs, c).length : 0;
  }).slice(0, 6);

  return (
    <footer
      data-theme={THEME.startsWith("aurora") ? "aurora" : undefined}
      className="footer-night relative isolate mt-10 overflow-hidden rounded-t-[2rem] md:rounded-t-[3rem]"
    >
      <div className="container-page pt-14 md:pt-20">
        {/* Email capture - new drops + free overlay */}
        <div className="grid items-center gap-8 border-b border-subtle pb-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-black text-ink md:text-4xl">
              Get new drops <span className="gradient-text">+ a free overlay</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-body">
              Join the cozy list - the free Cozy Starter Pack lands in your
              inbox, plus first peek at every new pack. Or hang out with us on{" "}
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-lavender underline-offset-4 hover:underline"
              >
                Telegram
              </a>
              .
            </p>
          </div>
          <FreePackForm />
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pt-12 lg:grid-cols-[1.25fr_1.35fr_0.8fr_0.9fr]">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <Link
              href="/#top"
              className="font-display inline-flex items-center gap-2 text-2xl font-black text-ink"
            >
              <span>
                Cozy<span className="gradient-text">Overlays</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-body">{SITE.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-lavender/25 bg-lavender/10 text-ink transition-colors hover:border-pink hover:bg-pink hover:text-on-accent"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newest packs, with their covers */}
          <FooterCol title="Just dropped" className="col-span-2 sm:col-span-1">
            {newest.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/shop/${p.slug}`}
                  className="group flex items-center gap-3 text-sm font-semibold text-body transition-colors hover:text-ink"
                >
                  <Image
                    src={etsyImage(p.image, "thumb")}
                    alt=""
                    width={72}
                    height={54}
                    className="h-[54px] w-[72px] shrink-0 rounded-lg border border-lavender/25 object-cover transition-colors group-hover:border-pink"
                  />
                  <span>{shortName(p.name)}</span>
                </Link>
              </li>
            ))}
          </FooterCol>

          {/* Browse */}
          <FooterCol title="Browse">
            {browse.map((c) => (
              <FooterLink key={c.name} href={c.href}>
                {c.name} <span className="ml-1 text-xs text-body/80">{c.count}</span>
              </FooterLink>
            ))}
            <FooterLink href="/bundles">Bundles</FooterLink>
            <FooterLink href="/collections/best-sellers">Best sellers</FooterLink>
            <FooterLink href="/collections">All collections</FooterLink>
            <FooterLink href="/shop">All packs</FooterLink>
          </FooterCol>

          {/* Help */}
          <FooterCol title="Help">
            <FooterLink href="/about">About us</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/#faq">FAQ</FooterLink>
            <FooterLink href="/#how">How It Works</FooterLink>
            <FooterLink href="/#tutorials">Tutorials</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/refund-policy">Refund Policy</FooterLink>
            <FooterLink href="/terms">Terms</FooterLink>
            <FooterLink href="/privacy">Privacy</FooterLink>
            <FooterLink href={LINKS.etsyContact} external>
              Message on Etsy
            </FooterLink>
            <FooterLink href={LINKS.email} external>
              {/* On a narrow screen the address may only break before the @. */}
              {CONTACT_EMAIL.split("@")[0]}
              <wbr />@{CONTACT_EMAIL.split("@")[1]}
            </FooterLink>
          </FooterCol>
        </div>

        <p className="font-display mt-14 text-center text-[clamp(1.55rem,4vw,3rem)] font-black leading-tight text-ink">
          Stay cozy,{" "}
          <span className="gradient-text inline-block">see you next stream</span>
        </p>
      </div>

      <div className="mt-6 md:mt-2">
        <FooterScene />
      </div>
      {/* Same colour as the nearest hill, so the scene has no bottom edge. */}
      <div className="bg-paper">
        <div className="container-page flex flex-col items-center justify-between gap-2 pb-8 pt-2 text-center text-sm text-muted sm:flex-row sm:text-left">
          <p>© 2026 CozyOverlays / CozyJsStudio. All rights reserved.</p>
          <p>Made for streamers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h3 className="label text-ink">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    "text-sm text-body transition-colors hover:text-lavender";
  if (external) {
    // mailto: hands off to the mail client - opening a blank tab for it just
    // leaves the visitor staring at an empty window.
    const isMail = href.startsWith("mailto:");
    return (
      <li>
        <a
          href={href}
          target={isMail ? undefined : "_blank"}
          rel={isMail ? undefined : "noopener noreferrer"}
          className={className}
        >
          {children}
        </a>
      </li>
    );
  }
  return (
    <li>
      <Link href={href} className={className}>
        {children}
      </Link>
    </li>
  );
}
