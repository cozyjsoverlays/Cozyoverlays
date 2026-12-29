import Link from "next/link";
import { Youtube, Send, Instagram } from "lucide-react";
import { LINKS, SITE, CONTACT_EMAIL } from "@/data/site";
import { PACKS } from "@/data/packs";
import { categoryCounts } from "@/data/categories";
import { getCollection, packsInCollection } from "@/data/collections";
import { getCatalogPacks } from "@/lib/products";
import { XIcon, PinterestIcon, EtsyIcon } from "@/components/icons";
import { FreePackForm } from "@/components/marketing/FreePackForm";

const SOCIALS = [
  { href: LINKS.twitter, label: "X (Twitter)", icon: <XIcon className="h-[18px] w-[18px]" /> },
  { href: LINKS.instagram, label: "Instagram", icon: <Instagram size={18} /> },
  { href: LINKS.pinterest, label: "Pinterest", icon: <PinterestIcon className="h-[18px] w-[18px]" /> },
  { href: LINKS.youtube, label: "YouTube", icon: <Youtube size={18} /> },
  { href: LINKS.telegram, label: "Telegram", icon: <Send size={18} /> },
  { href: LINKS.etsy, label: "Etsy", icon: <EtsyIcon className="h-[18px] w-[18px]" /> },
];

export function Footer() {
  const topPacks = PACKS.slice(0, 5);
  // Counts come from the catalog at build time, never from a stored number.
  const packs = getCatalogPacks();
  const browse = categoryCounts((slug) => {
    const c = getCollection(slug);
    return c ? packsInCollection(packs, c).length : 0;
  }).slice(0, 6);

  return (
    <footer className="relative overflow-hidden border-t-3 border-ink bg-surface-2">
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 h-56 w-[40rem] -translate-x-1/2 rotate-3 rounded-[40%] bg-pink/25"
      />
      <div className="container-page relative py-16">
        {/* Email capture - new drops + free overlay */}
        <div className="ink-card mb-14 grid items-center gap-8 p-8 md:grid-cols-2 md:p-10">
          <div>
            <h2 className="font-display text-3xl font-black text-ink">
              Get new drops <span className="gradient-text">+ a free overlay</span>
            </h2>
            <p className="mt-2 max-w-md text-sm text-body">
              Join the cozy list - the free Cozy Starter Pack lands in your
              inbox, plus first peek at every new pack. Or hang out with us on{" "}
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-lavender hover:text-burgundy"
              >
                Telegram
              </a>
              .
            </p>
          </div>
          <FreePackForm />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/#top"
              className="font-display flex items-center gap-2 text-xl font-black text-ink"
            >
              <span aria-hidden>🐾</span>
              Cozy<span className="gradient-text">Overlays</span>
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
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border-3 border-ink bg-surface text-on-accent shadow-ink-sm transition-all press-3d hover:-translate-y-[3px] hover:bg-pink hover:shadow-ink"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Packs */}
          <FooterCol title="Top Packs">
            {topPacks.map((p) => (
              <FooterLink key={p.slug} href={`/shop/${p.slug}`}>
                {p.name
                  .replace(" Animated Stream Package", "")
                  .replace(" Animated Package", "")
                  .replace(" Animated Pack", "")}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Browse */}
          <FooterCol title="Browse">
            <FooterLink href="/shop">All Packs</FooterLink>
            {browse.map((c) => (
              <FooterLink key={c.name} href={c.href}>
                {c.emoji} {c.name}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Help */}
          <FooterCol title="Help">
            <FooterLink href="/#faq">FAQ</FooterLink>
            <FooterLink href="/#how">How It Works</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/refund-policy">Refund Policy</FooterLink>
            <FooterLink href="/terms">Terms</FooterLink>
            <FooterLink href="/privacy">Privacy</FooterLink>
            <FooterLink href={LINKS.etsyContact} external>
              Message on Etsy
            </FooterLink>
            <FooterLink href={LINKS.email} external>
              {CONTACT_EMAIL}
            </FooterLink>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t-3 border-ink pt-6 text-sm text-muted sm:flex-row">
          <p>© 2026 CozyOverlays / CozyJsStudio. All rights reserved.</p>
          <p>Made with 🐾 for streamers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="label text-ink">
        {title}
      </h3>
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
