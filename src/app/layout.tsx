import type { Metadata } from "next";
import { Archivo, Cinzel } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import {
  SITE,
  LINKS,
  CONTACT_EMAIL,
  THEME,
  MODE_THEMES,
  MODE_STORAGE_KEY,
  GA_ID,
  GA_HOSTS,
  SITE_SALE_PERCENT,
} from "@/data/site";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { QuickView } from "@/components/commerce/QuickView";
import { JsonLd } from "@/components/seo/JsonLd";
import { AgentTools } from "@/components/AgentTools";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: SITE.avatar,
  description: SITE.tagline,
  email: CONTACT_EMAIL,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: CONTACT_EMAIL,
    availableLanguage: ["English"],
  },
  // The rating shown on the page and the rating in the markup have to be the
  // same number, so both read from REVIEW_SUMMARY rather than a literal.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: REVIEW_SUMMARY.average,
    reviewCount: REVIEW_SUMMARY.count,
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    LINKS.etsy,
    LINKS.youtube,
    LINKS.instagram,
    LINKS.pinterest,
    LINKS.twitter,
  ],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  potentialAction: {
    "@type": "SearchAction",
    // `q` is the param the shop's search box actually reads. This pointed at
    // `category`, which was never a free-text search and which the shop stopped
    // reading entirely - so the advertised search URL did nothing.
    target: `${SITE.url}/shop/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// Grotesque for every piece of UI text: nav, labels, buttons, body copy.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

// Cinzel: Roman inscriptional capitals. It carries the headlines, and its
// flat-sided letterforms are what make the extruded 3D treatment read as a
// solid edge rather than a smear.
// Cinzel: Roman inscriptional capitals. It carries every headline in both
// themes - its flat sides are what make the outlined treatment read as a
// solid edge rather than a smear.
const displayFont = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Animated Twitch Overlays & Stream Overlays · CozyOverlays",
    template: "%s · CozyOverlays",
  },
  description: `Cozy animated Twitch overlays, alerts, panels & emotes for OBS, Kick, YouTube & TikTok. ${SITE_SALE_PERCENT}% off here. ${REVIEW_SUMMARY.average}★ from ${REVIEW_SUMMARY.count} Etsy reviews.`,
  keywords: [
    "stream overlays",
    "animated overlays",
    "Twitch overlays",
    "OBS overlays",
    "cozy stream overlay",
    "Streamlabs",
    "CozyJsStudio",
  ],
  authors: [{ name: "CozyJsStudio" }],
  creator: "CozyJsStudio",
  openGraph: {
    type: "website",
    url: SITE.url,
    title: "CozyOverlays - Stream Overlays That Feel Alive & Cozy",
    description:
      "Animated overlay packs for Twitch, YouTube, Kick & TikTok. Etsy Star Seller · 4.9★ · 1.6K+ sales.",
    siteName: SITE.name,
    images: [{ url: SITE.avatar, width: 180, height: 180, alt: "CozyJsStudio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CozyOverlays - Stream Overlays That Feel Alive & Cozy",
    description:
      "Animated overlay packs for Twitch, YouTube, Kick & TikTok. Etsy Star Seller · 4.9★ · 1.6K+ sales.",
    creator: "@Cozyjsstudio",
    images: [SITE.avatar],
  },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The boot script below rewrites data-theme before React hydrates, so
    // React is told not to complain that the markup it finds has moved on.
    <html
      lang="en"
      data-theme={THEME}
      className={`${archivo.variable} ${displayFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Runs before the first paint: without it the page would render in
          the build-time theme and then jump to the visitor's own, which is
          the white flash every dark-mode site is judged by. It is a few
          lines inline on purpose - a module would arrive too late.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{
var P=${JSON.stringify(MODE_THEMES)},d=document.documentElement;
if(d.dataset.theme!==P.dark&&d.dataset.theme!==P.light)return;
var m=localStorage.getItem(${JSON.stringify(MODE_STORAGE_KEY)});
if(m==='light'||m==='dark')d.dataset.theme=P[m];
}catch(e){}})()`,
          }}
        />
        {/* Google's own off switch, so that previews and tests on any other
            address never count as visits or sales. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!${JSON.stringify(GA_HOSTS)}.includes(location.hostname))window[${JSON.stringify(`ga-disable-${GA_ID}`)}]=true`,
          }}
        />
      </head>
      <body className="grain grid-paper min-h-screen bg-paper font-sans antialiased">
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
        {children}
        <CartDrawer />
        <QuickView />
        <GoogleAnalytics gaId={GA_ID} />
        <AgentTools />
      </body>
    </html>
  );
}
