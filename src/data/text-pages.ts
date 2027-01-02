import { BLOG_POSTS } from "@/data/blog";
import { REVIEW_SUMMARY } from "@/data/reviews";
import { CONTACT_EMAIL, LINKS, SITE, SITE_SALE_PERCENT } from "@/data/site";
import { getCatalogPacks } from "@/lib/products";

export interface TextPage {
  /** Site path with both slashes: "/about/". */
  path: string;
  title: string;
  /** Text for search results. */
  description: string;
  updated?: string;
  lead?: string;
  /** Ways to reach us, shown as cards. */
  ways?: { name: string; text: string; label: string; href: string }[];
  /** Body text of the About and Contact pages takes [links](/path/) and **bold**. */
  sections: { heading: string; body: string[] }[];
}

const packCount = getCatalogPacks().length;

/** The About page's row of numbers. */
export const ABOUT_FACTS = [
  { value: "2025", label: "Selling since" },
  { value: "1.6K+", label: "Sales so far" },
  { value: `${REVIEW_SUMMARY.average} / 5`, label: `From ${REVIEW_SUMMARY.count} Etsy reviews` },
  { value: String(packCount), label: "Packs in the shop" },
];

/** Pages that are mostly text. Their Markdown versions are made from the same words. */
export const TEXT_PAGES = {
  about: {
    path: "/about/",
    title: "About CozyOverlays",
    description: `Meet CozyJsStudio, the small independent studio behind CozyOverlays: ${packCount} animated overlay packs for Twitch, YouTube, Kick and TikTok.`,
    lead: `CozyOverlays is the shop of CozyJsStudio, a tiny independent studio that draws animated stream overlays. There are ${packCount} packs here today, for Twitch, YouTube, Kick and TikTok.`,
    sections: [
      {
        heading: "What we draw",
        body: [
          "Most packs start with one animal in one place: a cat in a forest, a dragon under cherry blossoms, an otter on a train at sunset. In a full pack the screens, alerts, panels, emotes and badges all come from that same little world.",
          "Emotes, badges and panels are sold on their own too. You can look through [every pack](/shop/) or start from [a theme](/collections/).",
        ],
      },
      {
        heading: "Two ways to buy",
        body: [
          `**Here, with PayPal.** Most packs are ${SITE_SALE_PERCENT}% off their regular price. We send the download link to your PayPal address by email, usually within a few hours.`,
          `**On Etsy.** The download is instant in [our Etsy shop](${LINKS.etsy}). That is also where our reviews come from. Buyers wrote all ${REVIEW_SUMMARY.count} of them, and the shop has Etsy's Star Seller badge.`,
        ],
      },
      {
        heading: "What is in the files",
        body: [
          "Animated pieces are transparent .WEBM loops, and there is a still .PNG version of each. Twitch, YouTube and Kick packs are 1920×1080. TikTok packs are 1080×1920. They work in OBS Studio, Streamlabs and StreamElements.",
          "You pay once and can use a pack on all your own channels. Reselling or sharing the files is not allowed. The [terms](/terms/) and the [refund policy](/refund-policy/) say the rest.",
        ],
      },
      {
        heading: "A pack nobody else has",
        body: [
          "If you want your own character on screen, we draw [custom packs](/custom/) from your idea, with previews along the way.",
        ],
      },
      {
        heading: "Free things",
        body: [
          `The [blog](/blog/) has ${BLOG_POSTS.length} guides about OBS, overlays and small channels. The [free tools](/free-tools/) resize emotes, pick colors and work out your bitrate.`,
        ],
      },
    ],
  },
  contact: {
    path: "/contact/",
    title: "Contact Us",
    description: `Questions about an overlay pack, an order or a custom design? Email ${CONTACT_EMAIL} or message CozyJsStudio on Etsy. A real person answers.`,
    lead: "Questions about a pack, an order or a custom design? Write to us. A real person reads every message.",
    ways: [
      {
        name: "Email",
        text: "For orders paid here with PayPal, and for anything you want to ask before you buy.",
        label: CONTACT_EMAIL,
        href: LINKS.email,
      },
      {
        name: "Etsy messages",
        text: "For orders you made in our Etsy shop. You need an Etsy account to write there.",
        label: "Message us on Etsy",
        href: LINKS.etsyContact,
      },
    ],
    sections: [
      {
        heading: "My files have not arrived",
        body: [
          "We send PayPal orders by email to your PayPal address, usually within a few hours. Look in the spam folder first. If nothing is there, tell us the name of the pack and the email address of your PayPal account.",
        ],
      },
      {
        heading: "Something does not work",
        body: [
          "Tell us which file it is and which program you use, and add a screenshot. If the overlay has a black background in OBS, [this guide](/blog/obs-overlay-transparency-not-working/) usually fixes it.",
        ],
      },
      {
        heading: "I want a change or an extra piece",
        body: [
          "Name the pack and say what you need. Small tweaks are often free, and bigger additions usually cost a small fee.",
        ],
      },
      {
        heading: "I want a custom pack",
        body: [
          "The [brief generator](/free-tools/overlay-brief/) asks the questions we would ask. Copy the result into your message. The [custom page](/custom/) shows the price and what you get.",
        ],
      },
      {
        heading: "I paid twice or bought the wrong pack",
        body: [
          "Write before you download the files, and we will look at it with you. The [refund policy](/refund-policy/) explains how it works.",
        ],
      },
    ],
  },
  "refund-policy": {
    path: "/refund-policy/",
    title: "Refund Policy",
    description: "Refund policy for CozyOverlays digital download products.",
    updated: "June 2026",
    sections: [
      {
        heading: "Digital goods are non-refundable",
        body: [
          "Every product sold on CozyOverlays is a digital download. Because digital files cannot be returned, all sales are final once a download link has been accessed.",
        ],
      },
      {
        heading: "Technical issues",
        body: [
          `If a file is corrupted, won't open, or a download link isn't working, email ${CONTACT_EMAIL} within a reasonable time and we'll repair the file or re-issue your download links. We want every pack working on your stream.`,
        ],
      },
      {
        heading: "Accidental or duplicate purchases",
        body: [
          `If you were charged twice for the same pack or purchased in error before downloading, email ${CONTACT_EMAIL} and we'll review it case by case.`,
        ],
      },
    ],
  },
  terms: {
    path: "/terms/",
    title: "Terms of Service",
    description: "Terms of service for using CozyOverlays.",
    updated: "June 2026",
    sections: [
      {
        heading: "License",
        body: [
          "When you purchase a pack, you receive a personal, non-exclusive license to use the assets on your own streams and channels across Twitch, YouTube, Kick, and TikTok.",
          "You may not resell, redistribute, or share the source files, or claim the artwork as your own original work.",
        ],
      },
      {
        heading: "Permitted use",
        body: [
          "Use the overlays on your live streams, recordings, and channel branding. Custom commissions may carry additional terms agreed at the time of order.",
        ],
      },
      {
        heading: "Payments",
        body: [
          "Payments are processed securely by PayPal. CozyOverlays never sees or stores your full payment details.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "We may update these terms over time. Continued use of the site after an update constitutes acceptance of the revised terms.",
        ],
      },
    ],
  },
  privacy: {
    path: "/privacy/",
    title: "Privacy Policy",
    description: "How CozyOverlays handles your data.",
    updated: "January 2027",
    sections: [
      {
        heading: "What we collect",
        body: [
          "To deliver your purchase we store your email address and order details (which packs you bought and when). Your cart is kept in your own browser's local storage.",
        ],
      },
      {
        heading: "Payments",
        body: [
          "Payments are handled entirely by PayPal. We receive a confirmation and your payer email, but never your card or bank details.",
        ],
      },
      {
        heading: "Visitor statistics",
        body: [
          "We use Google Analytics, which sets cookies, to count visits and to see which pages and packs people like. It also records which packs are added to a bundle or bought here, and for how much. We never send it your name or your email address.",
          "You can switch it off with your browser's cookie settings or with Google's opt-out add-on at tools.google.com/dlpage/gaoptout.",
        ],
      },
      {
        heading: "Email",
        body: [
          "We use your email to send your download links and messages about your order.",
          "If you ask for the free pack, we email it to you and add you to our list for new packs. Every email to the list has an unsubscribe link.",
          "Resend sends our emails and Kit keeps the list. We don't sell your data.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          `Want your order data removed after your download window closes? Email ${CONTACT_EMAIL} and we'll take care of it.`,
        ],
      },
    ],
  },
} satisfies Record<string, TextPage>;

/** schema.org data of the About and Contact pages. */
export const textPageLd = (type: "AboutPage" | "ContactPage", page: TextPage) => ({
  "@context": "https://schema.org",
  "@type": type,
  name: page.title,
  description: page.description,
  url: SITE.url + page.path,
  mainEntity: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: CONTACT_EMAIL,
  },
});
