export type PackCategory =
  | "cat"
  | "dragon"
  | "bear"
  | "fox"
  | "frog"
  | "japanese"
  | "witchy"
  | "room"
  | "seasonal";

export type PackFeature =
  | "Animated Screens"
  | "Alerts"
  | "Panels"
  | "Emotes"
  | "Sub Badges"
  | "Vertical Overlays"
  | "Webcam Frames";

export interface Pack {
  slug: string;
  name: string;
  /** Full Etsy listing title (keyword-rich) - used for SEO metadata. */
  title?: string;
  category: PackCategory;
  price: string;
  /** Original price for sale framing (strikethrough + % badge). */
  compareAt?: string;
  /** `price` came from Etsy's feed and may already be reduced: no site sale. */
  feedPrice?: boolean;
  /** Short summary shown on cards. */
  description: string;
  /** Full listing description from Etsy, newline-separated. */
  details?: string;
  image: string;
  /** Every listing photo, in Etsy's order (image is the first). */
  images?: string[];
  /** Etsy listing tags - the seller's own keywords. */
  tags?: string[];
  video?: string;
  etsy: string;
  features: PackFeature[];
  bestseller?: boolean;
  isNew?: boolean;
}

export interface Review {
  name: string;
  date: string;
  stars: number;
  quote: string;
  pack: string;
}

export interface Category {
  name: string;
  emoji: string;
  count: number;
  href: string;
}

export interface BlogTable {
  columns: string[];
  rows: string[][];
}

export interface BlogBlock {
  heading?: string;
  paragraphs: string[];
  /** Things to do in order. */
  steps?: string[];
  list?: string[];
  table?: BlogTable;
  /** Text under the steps, list or table. */
  after?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Search-result title, for a `title` that Google would cut. */
  metaTitle?: string;
  excerpt: string;
  date: string;
  /** ISO date (YYYY-MM-DD) for SEO structured data + <time>. */
  isoDate?: string;
  /** ISO date of the last real rewrite. */
  updated?: string;
  /** Counted from the text in blog.ts. */
  readingTime: string;
  tag: string;
  /** Text for search results, when the excerpt is only a teaser. */
  description?: string;
  /** The whole answer in two or three sentences that make sense on their own. */
  answer?: string;
  /** SEO keywords for metadata + JSON-LD. */
  keywords?: string[];
  /** OG/preview image (usually a relevant pack image). */
  heroImage?: string;
  /** Article body. Paragraphs support inline markdown links [text](url) and **bold**. */
  body: BlogBlock[];
  faq?: FaqEntry[];
  /** Where the facts and numbers come from. */
  sources?: { label: string; href: string }[];
  /** Prominent call-to-action box (drives to shop/Etsy). */
  cta?: { heading: string; text: string; href: string; label: string };
  /** Helpful links shown at the end of the post. */
  resources?: { label: string; href: string }[];
}

/** New text for a post. Its date, tag, picture and links stay as they were. */
export type BlogRewrite = Required<Pick<BlogPost, "title" | "metaTitle" | "excerpt" | "keywords" | "answer" | "body" | "faq">> &
  Pick<BlogPost, "sources">;

export interface FaqEntry {
  question: string;
  answer: string;
}
