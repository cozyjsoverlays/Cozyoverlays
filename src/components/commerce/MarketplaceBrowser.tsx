"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/commerce/ProductCard";
import { ProductLightbox } from "@/components/commerce/ProductLightbox";
import type { MarketData, MarketItem } from "@/lib/marketplace";
import { groupPacks } from "@/lib/group-packs";
import { SORTS, type SortId } from "@/lib/market-sorts";
import type { ProductDTO } from "@/lib/products";
import { clsx } from "@/lib/clsx";

/**
 * The marketplace browser: search, sort and facet filters over the whole
 * catalog. Everything runs in the browser against a prebuilt list (the site is
 * a static export, so there is no search server), and the active state is
 * mirrored into the URL so a filtered view can be linked and shared.
 */

const PAGE = 24;

interface State {
  q: string;
  types: string[];
  themes: string[];
  sale: boolean;
  max: number | null;
  sort: SortId;
}

function readUrl(data: MarketData): State {
  const empty: State = { q: "", types: [], themes: [], sale: false, max: null, sort: "featured" };
  if (typeof window === "undefined") return empty;
  const p = new URLSearchParams(window.location.search);
  const list = (k: string, valid: string[]) =>
    (p.get(k) ?? "").split(",").filter((v) => valid.includes(v));
  const max = Number(p.get("max"));
  return {
    q: p.get("q") ?? "",
    types: list("type", data.types.map((t) => t.id)),
    // `collection` is also the query the collection pages link with.
    themes: list("collection", data.themes.map((t) => t.id)),
    sale: p.get("sale") === "1",
    max: Number.isFinite(max) && max > 0 ? max : null,
    sort: (SORTS.find((s) => s.id === p.get("sort"))?.id as SortId) ?? "featured",
  };
}

export function MarketplaceBrowser({ data }: { data: MarketData }) {
  const [s, setS] = useState<State>({
    q: "",
    types: [],
    themes: [],
    sale: false,
    max: null,
    sort: "featured",
  });
  const [shown, setShown] = useState(PAGE);
  const [active, setActive] = useState<ProductDTO | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  // A static export can't read searchParams on the server, so the URL is
  // applied after mount.
  useEffect(() => {
    setS(readUrl(data));
  }, [data]);

  // Mirror the state back into the URL so the view is linkable.
  useEffect(() => {
    const url = new URL(window.location.href);
    const set = (k: string, v: string) => {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    };
    set("q", s.q);
    set("type", s.types.join(","));
    set("collection", s.themes.join(","));
    set("sale", s.sale ? "1" : "");
    set("max", s.max ? String(s.max) : "");
    set("sort", s.sort === "featured" ? "" : s.sort);
    window.history.replaceState({}, "", url);
  }, [s]);

  useEffect(() => setShown(PAGE), [s]);

  const results = useMemo(() => {
    const terms = s.q.toLowerCase().split(/\s+/).filter(Boolean);
    let out = data.items.filter((i) => {
      if (terms.length && !terms.every((t) => i.haystack.includes(t))) return false;
      if (s.types.length && !s.types.includes(i.type)) return false;
      if (s.themes.length && !s.themes.some((t) => i.themes.includes(t))) return false;
      if (s.sale && i.sitePriceCents >= i.regularCents) return false;
      if (s.max !== null && i.sitePriceCents > s.max * 100) return false;
      return true;
    });

    const by: Record<SortId, (a: MarketItem, b: MarketItem) => number> = {
      featured: (a, b) =>
        Number(b.bestseller) - Number(a.bestseller) || Number(b.isNew) - Number(a.isNew),
      newest: (a, b) => Number(b.isNew) - Number(a.isNew),
      "price-asc": (a, b) => a.sitePriceCents - b.sitePriceCents,
      "price-desc": (a, b) => b.sitePriceCents - a.sitePriceCents,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    out = [...out].sort(by[s.sort]);
    return out;
  }, [data.items, s]);

  const groups = useMemo(() => groupPacks(results, data.items), [results, data.items]);

  const toggle = (key: "types" | "themes", id: string) =>
    setS((p) => ({
      ...p,
      [key]: p[key].includes(id) ? p[key].filter((v) => v !== id) : [...p[key], id],
    }));

  const activeCount =
    s.types.length + s.themes.length + (s.sale ? 1 : 0) + (s.max !== null ? 1 : 0);
  const clearAll = () =>
    setS({ q: "", types: [], themes: [], sale: false, max: null, sort: s.sort });

  const filters = (
    <div className="space-y-7">
      <FacetGroup
        title="Type"
        options={data.types}
        selected={s.types}
        onToggle={(id) => toggle("types", id)}
      />
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-muted">Max price</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {[10, 15, 20, 30].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setS((p) => ({ ...p, max: p.max === v ? null : v }))}
              aria-pressed={s.max === v}
              className={clsx(
                "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                s.max === v
                  ? "border-lavender/60 bg-lavender/15 text-heading"
                  : "border-subtle bg-surface-2 text-body hover:border-lavender/40",
              )}
            >
              Under ${v}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setS((p) => ({ ...p, sale: !p.sale }))}
            aria-pressed={s.sale}
            className={clsx(
              "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
              s.sale
                ? "border-pink/60 bg-pink/15 text-heading"
                : "border-subtle bg-surface-2 text-body hover:border-pink/40",
            )}
          >
            On sale
          </button>
        </div>
      </div>
      <FacetGroup
        title="Theme"
        options={data.themes}
        selected={s.themes}
        onToggle={(id) => toggle("themes", id)}
        scroll
      />
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
      {/* Filter rail */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-heading">Filters</h2>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-bold text-lavender hover:text-burgundy"
              >
                Clear all
              </button>
            )}
          </div>
          {filters}
        </div>
      </aside>

      <div>
        {/* Search + sort */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={s.q}
              onChange={(e) => setS((p) => ({ ...p, q: e.target.value }))}
              placeholder="Search packs - try raven, sakura, emotes..."
              aria-label="Search packs"
              className="w-full rounded-xl border border-subtle bg-surface/60 py-2.5 pl-10 pr-4 text-sm text-heading placeholder:text-muted focus:border-lavender/50 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface-2 px-4 py-2.5 text-sm font-bold text-heading hover:border-lavender/40 lg:hidden"
          >
            <SlidersHorizontal size={15} /> Filters
            {activeCount > 0 && (
              <span className="rounded-full bg-lavender/20 px-1.5 text-xs">{activeCount}</span>
            )}
          </button>

          <label className="sr-only" htmlFor="sort">
            Sort packs
          </label>
          <select
            id="sort"
            value={s.sort}
            onChange={(e) => setS((p) => ({ ...p, sort: e.target.value as SortId }))}
            className="rounded-xl border border-subtle bg-surface/60 px-3 py-2.5 text-sm font-medium text-heading focus:border-lavender/50 focus:outline-none"
          >
            {SORTS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Result count + active chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted">
            {results.length} pack{results.length === 1 ? "" : "s"}
          </span>
          {s.types.map((id) => (
            <Chip key={id} label={data.types.find((t) => t.id === id)?.label ?? id} onClear={() => toggle("types", id)} />
          ))}
          {s.themes.map((id) => (
            <Chip key={id} label={data.themes.find((t) => t.id === id)?.label ?? id} onClear={() => toggle("themes", id)} />
          ))}
          {s.max !== null && <Chip label={`Under $${s.max}`} onClear={() => setS((p) => ({ ...p, max: null }))} />}
          {s.sale && <Chip label="On sale" onClear={() => setS((p) => ({ ...p, sale: false }))} />}
        </div>

        {results.length === 0 ? (
          <p className="py-20 text-center text-body">
            Nothing matches that yet.{" "}
            <button type="button" onClick={clearAll} className="font-bold text-lavender">
              Clear the filters
            </button>{" "}
            to see all {data.items.length} packs.
          </p>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {groups.slice(0, shown).map((g) => (
                <ProductCard key={g.key} product={g.lead} options={g.options} onOpenMedia={setActive} />
              ))}
            </div>
            {shown < groups.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShown((n) => n + PAGE)}
                  className="rounded-xl border border-subtle bg-surface-2 px-6 py-3 text-sm font-bold text-heading transition-colors hover:border-lavender/40"
                >
                  Show more packs
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile filter sheet */}
      {panelOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setPanelOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-subtle bg-surface p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-heading">Filters</h2>
              <div className="flex items-center gap-3">
                {activeCount > 0 && (
                  <button type="button" onClick={clearAll} className="text-xs font-bold text-lavender">
                    Clear all
                  </button>
                )}
                <button type="button" onClick={() => setPanelOpen(false)} aria-label="Close filters">
                  <X size={20} className="text-muted" />
                </button>
              </div>
            </div>
            {filters}
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              className="mt-7 w-full rounded-xl bg-lavender py-3 text-sm font-bold text-ink"
            >
              Show {results.length} pack{results.length === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      )}

      {active && <ProductLightbox product={active} onClose={() => setActive(null)} />}
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <button
      type="button"
      onClick={onClear}
      className="inline-flex items-center gap-1.5 rounded-full border border-lavender/40 bg-lavender/10 px-3 py-1 text-xs font-bold text-heading hover:border-pink/50"
    >
      {label} <X size={12} />
    </button>
  );
}

function FacetGroup({
  title,
  options,
  selected,
  onToggle,
  scroll = false,
}: {
  title: string;
  options: Array<{ id: string; label: string; count: number }>;
  selected: string[];
  onToggle: (id: string) => void;
  scroll?: boolean;
}) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wide text-muted">{title}</h3>
      <ul className={clsx("mt-3 space-y-1.5", scroll && "max-h-72 overflow-y-auto pr-1")}>
        {options.map((o) => (
          <li key={o.id}>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-body hover:text-heading">
              <input
                type="checkbox"
                checked={selected.includes(o.id)}
                onChange={() => onToggle(o.id)}
                className="h-4 w-4 shrink-0 rounded border-subtle bg-surface-2 accent-lavender"
              />
              <span className="flex-1">{o.label}</span>
              <span className="text-xs text-muted">{o.count}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
