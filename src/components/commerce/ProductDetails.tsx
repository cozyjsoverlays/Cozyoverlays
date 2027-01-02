import {
  Check,
  ClipboardList,
  MonitorCheck,
  PackageOpen,
  Plus,
  ScrollText,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Underlined } from "@/components/ui/Underlined";
import { COMPATIBILITY, HOW_IT_WORKS } from "@/data/site";
import { listingParts } from "@/lib/listing";
import type { ProductDTO } from "@/lib/products";
import { packNoun, packPlatforms, type PackType } from "@/lib/seo";

/** What is true for every pack of a kind, whatever its listing says. */
const ABOUT_KIND: Record<PackType, { benefits: string[]; audience: string[] }> = {
  overlay: {
    benefits: [
      "One look for the whole stream: every piece is drawn for the same theme.",
      "Animated .WEBM files with a transparent background, plus still .PNG versions.",
      "Nothing to design. Add the files to OBS, Streamlabs or StreamElements.",
      "Paid once. No subscription.",
    ],
    audience: [
      "New streamers who want screens, alerts and panels ready before the first stream.",
      "Channels that are changing their look and want everything to match.",
      "Cozy, gaming, art, music and VTuber streams on Twitch, YouTube, Kick or TikTok.",
    ],
  },
  emotes: {
    benefits: [
      "Emotes in one drawing style, so they look like a set in chat.",
      "Nothing to design. Upload the files in your channel settings.",
      "Paid once. No subscription.",
    ],
    audience: [
      "Streamers who want their own emotes for chat and subscribers.",
      "Communities that need matching emotes for Discord.",
    ],
  },
  badges: {
    benefits: [
      "Icons in one drawing style, so every level looks like part of a set.",
      "Nothing to design. Upload the files in your channel settings.",
      "Paid once. No subscription.",
    ],
    audience: [
      "Affiliates and partners who want to reward loyal subscribers.",
      "Streamers who want custom icons in chat or on channel point rewards.",
    ],
  },
  panels: {
    benefits: [
      "Panels in one drawing style, for a tidy channel page.",
      "Nothing to design. Upload the files under your stream on Twitch.",
      "Paid once. No subscription.",
    ],
    audience: [
      "Streamers who want an About section that matches their stream.",
      "New channels that need rules, schedule and social panels from day one.",
    ],
  },
};

/** The full description of a pack, folded into sections. All of it is in the
 *  page from the start, so search engines read it whether it is open or not. */
export function ProductDetails({ product }: { product: ProductDTO }) {
  const kind = packNoun(product.name);
  const animated = kind === "overlay";
  const { intro, included, notes } = listingParts(product.details ?? "");
  const { benefits, audience } = ABOUT_KIND[kind];
  // TikTok and screens-only packs hold no panels, and not every one has alerts.
  const isFull = !animated || product.features.includes("Panels");
  const suits = isFull
    ? audience
    : [
        "New streamers who want their screens ready before the first stream.",
        "Channels that are changing their look and want everything to match.",
        `Cozy, gaming, art, music and VTuber streams on ${packPlatforms(product.name)}.`,
      ];

  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="text-center text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold text-heading">
        Product <Underlined>details</Underlined>
      </h2>

      <div className="mt-12 flex flex-col gap-2.5">
        <Section icon={ClipboardList} title="Overview" open>
          <p>{product.description}</p>
          {/* The exact Etsy title, so a shopper who searches for it finds this
              page and can see it is the same pack. */}
          {product.title !== product.name && <p>Listed on Etsy as: {product.title}</p>}
          <Lines lines={intro} />
          {product.tags.length > 0 && (
            <ul aria-label="Tags" className="flex flex-wrap gap-2 pt-2">
              {product.tags.map((t) => (
                <li key={t} className="rounded-full bg-surface px-3 py-1.5 text-xs text-body">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </Section>

        {included.length > 0 && (
          <Section icon={PackageOpen} title="What's included">
            <div className="gap-x-10 sm:columns-2">
              {included.map((g, i) => (
                <div key={i} className="mb-5 break-inside-avoid">
                  {g.heading && <h4 className="font-sans font-bold normal-case text-heading">{g.heading}</h4>}
                  {g.items.length > 0 && <Ticks items={g.items} className="mt-1.5" />}
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section icon={Zap} title="Key benefits">
          <Ticks items={benefits} />
        </Section>

        <Section icon={Users} title="Who is this for?">
          <Ticks items={suits} />
        </Section>

        <Section icon={Wrench} title="How it works">
          <ol className="flex flex-col gap-4">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="flex gap-3.5">
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary"
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block font-bold text-heading">
                    {!animated && i === HOW_IT_WORKS.length - 1 ? "Upload them to your channel" : step.title}
                  </span>
                  {!animated && i === HOW_IT_WORKS.length - 1
                    ? "Add the files in your channel settings and they are ready to use."
                    : step.desc}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section icon={MonitorCheck} title="Delivery & compatibility">
          <p>
            Nothing physical ships.{" "}
            {product.onSite
              ? "Pay here with PayPal and we email the download link to your PayPal address, usually within a few hours. Buy on Etsy and the download is instant. Either way you get"
              : "This one is sold on Etsy, which delivers it. You get"}{" "}
            a PDF with a direct link to a Google Drive folder with the complete
            package{animated && ", ready to drop into OBS, Streamlabs or StreamElements"}.
          </p>
          <ul aria-label="Works with" className="flex flex-wrap gap-2 pt-1">
            {COMPATIBILITY.slice(0, animated ? undefined : 3).map((c) => (
              <li key={c} className="rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-heading">
                {c}
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={ScrollText} title="License & refunds">
          <p>
            Licensed for personal use on your own channels. Resale or redistribution isn&apos;t
            allowed. Because these are digital products, orders can&apos;t be refunded, but
            we&apos;ll always help fix any issue: message us and we&apos;ll make it right.
          </p>
          <Lines lines={notes} />
        </Section>
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  open = false,
  children,
}: {
  icon: LucideIcon;
  title: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={open} className="fold group rounded-2xl bg-surface-2">
      <summary className="flex cursor-pointer list-none items-center gap-3.5 rounded-2xl px-5 py-5 sm:px-7">
        <Icon size={22} strokeWidth={1.75} className="shrink-0 text-heading" aria-hidden />
        <h3 className="flex-1 font-sans text-base font-bold normal-case text-heading sm:text-lg">
          {title}
        </h3>
        <Plus
          size={20}
          className="shrink-0 text-heading transition-transform duration-300 group-open:rotate-45"
          aria-hidden
        />
      </summary>
      <div className="flex flex-col gap-3 px-5 pb-7 pt-1 text-[15px] leading-relaxed text-body sm:px-7">
        {children}
      </div>
    </details>
  );
}

function Ticks({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-col gap-2 ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <Check size={17} className="mt-1 shrink-0 text-lavender" aria-hidden />
          <span className="min-w-0 break-words">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <p key={i} className="break-words">
      {line}
    </p>
  ));
}
