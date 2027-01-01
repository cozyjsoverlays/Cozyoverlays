import type { FaqEntry } from "@/lib/types";

/**
 * The site's visual theme. This one line is the whole switch.
 *
 *   "aurora"  the original look: dark plum page, frosted glass panels,
 *             pink -> purple -> cyan gradient lettering
 *   "collage" cream paper, heavy black outlines, flat purple/pink blocks
 *   "jelly"   soft pink game-console plastic with die-cut stickers
 *
 *   "aurora-light"  the same design in light mode
 *
 * For the aurora pair this is also the mode a first-time visitor sees; the
 * header switch moves between the two and remembers the choice.
 *
 * It sets `data-theme` on <html>, which selects a palette in globals.css.
 * Every colour, border, shadow and headline treatment follows from it, and
 * the jelly theme's stickers and charms render only under that theme - so
 * changing this word really does restore a previous design, not a tinted
 * version of the current one.
 */
export const THEME: "aurora" | "collage" | "jelly" | "aurora-light" = "aurora-light";

/**
 * The two themes the header's dark/light switch moves between.
 *
 * Mode and theme are deliberately not the same thing. A theme is a whole
 * design; a mode is which way up it is lit. Only the aurora pair has both
 * halves, so the switch hides itself under `collage` and `jelly`, which
 * are light-only designs rather than light modes of something else.
 *
 * To make the cream collage look the light half instead, change one word
 * here - nothing else needs to know.
 */
export const MODE_THEMES = { dark: "aurora", light: "aurora-light" } as const;
export type Mode = keyof typeof MODE_THEMES;

/** Where a visitor's choice is remembered. */
export const MODE_STORAGE_KEY = "co-mode";

/** Google Analytics property of the live site. */
export const GA_ID = "G-6GX8B1FJVT";
/** Only visits to these addresses are counted. */
export const GA_HOSTS = ["cozyoverlays.com", "www.cozyoverlays.com"];

export const SITE = {
  name: "CozyOverlays",
  shop: "CozyJsStudio",
  url: "https://cozyoverlays.com",
  tagline:
    "Animated stream overlay packs that feel alive & cozy - for Twitch, YouTube, Kick & TikTok.",
  avatar:
    "https://i.etsystatic.com/61635066/r/isla/962937/85081868/isla_180x180.85081868_iwuxhcgu.jpg",
} as const;

/**
 * Percent off the regular price of every pack bought on this site with PayPal.
 * Etsy runs its own sale, so check both when changing it.
 */
export const SITE_SALE_PERCENT = 60;

/** Etsy shop home - fallback target when a pack has no specific listing URL. */
export const ETSY_SHOP_URL = "https://cozyjsstudio.etsy.com";

/**
 * Where customer email actually lands. The site tells people to "contact us"
 * in several places, so it needs a real inbox and not only an Etsy message
 * thread - buyers who haven't ordered yet can't start one.
 */
export const CONTACT_EMAIL = "cozyjsstudio@gmail.com";

/**
 * Direct on-site purchase via PayPal Smart Buttons (runs fully in the browser -
 * static-site friendly). Paste your LIVE PayPal **Client ID** (a public value,
 * safe to commit) from https://developer.paypal.com/dashboard/ → Apps & Credentials.
 * Leave empty to hide the "Buy on Site" button (Etsy stays the only option).
 * This id is for payments without a server: PayPal emails you each sale; send
 * the pack to the buyer's PayPal email. Automatic delivery uses the keys on the
 * host instead (src/lib/delivery.ts).
 */
export const PAYPAL_CLIENT_ID =
  "BAApUgc7_t_via95lx3zYwXLAayCUid4gmV01pTAHRWDVaugqQGDIlAzdqXYoa4ptpi2OXdkVhF11mbhK0";

/**
 * Email lead-magnet (Cozy Starter Pack popup). Static site = no server, so the
 * popup posts the email straight to your provider's PUBLIC form endpoint (no
 * secret key). Paste your Kit/ConvertKit/MailerLite/Beehiiv form POST URL here.
 *   Kit example: https://app.kit.com/forms/0000000/subscriptions
 * Leave empty to keep the popup in demo mode (it shows success but won't capture).
 */
export const NEWSLETTER_FORM_ACTION =
  "https://app.kit.com/forms/9623698/subscriptions";

export const LINKS = {
  email: `mailto:${CONTACT_EMAIL}`,
  etsy: "https://cozyjsstudio.etsy.com",
  etsyCats:
    "https://cozyjsstudio.etsy.com?section_id=56165083",
  etsyContact: "https://cozyjsstudio.etsy.com/messages/new?with_id=1121232907",
  etsyCustom:
    "https://cozyjsstudio.etsy.com/listing/4500763545/custom-animated-twitch-stream-overlay",
  youtube: "https://www.youtube.com/@cozyjsstudio",
  telegram: "https://t.me/Cozyjsstudio",
  pinterest: "https://www.pinterest.com/cozyjsstudio/",
  instagram: "https://www.instagram.com/cozyjsstudio/",
  twitter: "https://twitter.com/Cozyjsstudio",
} as const;

export const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Bundles", href: "/bundles" },
  { label: "Collections", href: "/collections" },
  { label: "Free Tools", href: "/free-tools" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const HERO_STATS = [
  "1.6K+ happy streamers",
  `💜 ${SITE_SALE_PERCENT}% off every pack here`,
  "4.9★ from 210 reviews",
  "🎮 OBS & Streamlabs ready",
  "475+ unique packs",
] as const;

export const TRUST_ITEMS = [
  "⭐ Etsy Star Seller",
  "210 Reviews · 4.9 avg",
  `${SITE_SALE_PERCENT}% off every pack here`,
  "OBS & Streamlabs",
  ".WEBM + .PNG included",
] as const;

export const COMPATIBILITY = [
  "Twitch",
  "YouTube",
  "Kick",
  "TikTok",
  "OBS Studio",
  "Streamlabs",
  "StreamElements",
] as const;

interface AboutPoint {
  name: string;
  text: string;
  link?: { label: string; href: string };
}

/** The "Who are we?" section of the home page. */
export const ABOUT: {
  image: { src: string; alt: string };
  intro: string;
  groups: { title: string; points: AboutPoint[] }[];
  closing: string;
} = {
  image: {
    src: "/studio/who-we-are.jpg",
    alt: "The CozyJsStudio mascot, a purple-haired cat girl in a headset, setting up the Moonlit Rooftop Cat overlay pack at her desk",
  },
  intro:
    "CozyJsStudio is a tiny independent studio obsessed with one thing: making streams feel warm. Every pack starts as its own little world and becomes a living, animated overlay that looks like it belongs to you.",
  groups: [
    {
      title: "Streamers already trust us",
      points: [
        {
          name: "Etsy Star Seller",
          text: "the badge Etsy gives to shops with great reviews, quick replies and orders on time.",
        },
        {
          name: "4.9 stars from 210 reviews",
          text: "every one of them written by a buyer on Etsy.",
          link: { label: "Read the reviews", href: "/#reviews" },
        },
        {
          name: "1.6K+ sales since 2025",
          text: "to streamers all over the world, on Twitch, Kick, YouTube and TikTok.",
        },
      ],
    },
    {
      title: "A world for every channel",
      points: [
        {
          name: "Full stream packs",
          text: "screens, alerts, panels, emotes and badges that all match.",
          link: { label: "See the bundles", href: "/bundles/" },
        },
        {
          name: "Cute and cozy",
          text: "forest cats, foxes, pandas, frogs and soft pink sakura.",
          link: { label: "See the animals", href: "/collections/cute-animals/" },
        },
        {
          name: "Dark and magical",
          text: "candlelight, spellbooks, black cats and deep night skies.",
          link: { label: "See the witchy packs", href: "/collections/witchy-gothic-overlays/" },
        },
        {
          name: "Made just for you",
          text: "your own character, colors and emotes in a custom pack.",
          link: { label: "Ask for a custom pack", href: "/custom/" },
        },
      ],
    },
    {
      title: "What you can count on",
      points: [
        {
          name: "Files that just work",
          text: "animated .WEBM and static .PNG, ready for OBS Studio, Streamlabs and StreamElements.",
        },
        {
          name: "No design skills needed",
          text: "drop the files into your scenes and go live.",
        },
        {
          name: "A real person answers",
          text: "if something does not work, write to us and we help you fix it.",
        },
      ],
    },
  ],
  closing: "Pick the world your channel lives in, and we will help you bring it to life.",
};

export const HOW_IT_WORKS = [
  {
    title: "Pick a Pack",
    desc: "Browse the shop and add your favorite cozy worlds to your bundle.",
  },
  {
    title: "Pay with PayPal",
    desc: "Check out securely in seconds - no account or Etsy detour required.",
  },
  {
    title: "Get Your Files",
    desc: "We email the download link to your PayPal address, usually within a few hours. On Etsy the download is instant.",
  },
  {
    title: "Add to OBS & Go Live",
    desc: "Drop the .WEBM screens into OBS or Streamlabs and glow up your stream.",
  },
] as const;

export const TUTORIALS = [
  {
    title: "OBS Setup in Under 5 Minutes",
    desc: "Add animated .WEBM overlays as browser sources the right way.",
    tag: "Setup",
  },
  {
    title: "Full Pack Showcase",
    desc: "A walkthrough of every screen, alert, and panel in a cozy pack.",
    tag: "Showcase",
  },
  {
    title: "Stream Tips for New Creators",
    desc: "Small touches that make your stream feel polished from day one.",
    tag: "Tips",
  },
] as const;

export const FAQ: FaqEntry[] = [
  {
    question: "How do I get my files?",
    answer:
      "Nothing physical ships. If you pay here with PayPal, we email the download link to your PayPal address, usually within a few hours. If you buy on Etsy, the download is instant. Either way you get a PDF with a direct link to a Google Drive folder with the complete package: animated .WEBM files (transparent, loop-ready) plus .PNG versions.",
  },
  {
    question: "Will these work with OBS and Streamlabs?",
    answer:
      "Yes. Every animated screen ships as a transparent .WEBM you can drop into OBS Studio, Streamlabs, or StreamElements as a browser/media source. If Streamlabs gives you upload trouble, add the files manually the same way you would in OBS - they're standard .WEBM and .PNG.",
  },
  {
    question: "Which platforms and sizes are supported?",
    answer:
      "Twitch, Kick, YouTube, and TikTok Live. Twitch/Kick packs are 16:9 (1920×1080) and TikTok packs are vertical 9:16 (1080×1920), all at 60fps, so they look crisp on each platform's layout.",
  },
  {
    question: "Can I request redesigns or extra assets?",
    answer:
      `Yes - email ${CONTACT_EMAIL} or message us on Etsy. Small tweaks are often free, and bigger additions are usually a small fee. For full personalization (your own character, palette, and emotes), grab a custom commission.`,
  },
  {
    question: "What's your refund policy?",
    answer:
      `Because these are instant-download digital goods, orders can't be refunded - but we'll always help fix any issue. Email ${CONTACT_EMAIL} and we'll make it right.`,
  },
  {
    question: "Do you take custom commissions?",
    answer:
      "Yes! The Custom Full Pack Bundle is $99.87 right now (usually $399.50) and includes your own character or mascot, a custom palette, every screen and alert, custom emotes, a sub badge set, and matching panels and overlays.",
  },
];
