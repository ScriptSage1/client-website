"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useTransition, useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Dialog } from "radix-ui";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { products, styles, occasions, fabrics, displayPrice, byVideoId, editorialImage, leadAlt, type Product } from "@/lib/catalog";
import { ProductCard } from "@/components/product/product-card";

type Sort = "new" | "price-asc" | "price-desc";
const sortLabels: Record<Sort, string> = { new: "Newest first", "price-asc": "Price: low to high", "price-desc": "Price: high to low" };
const styleLabel: Record<string, string> = { "3-piece set": "3-piece sets", "Co-ord set": "Co-ords", "2-piece set": "2-piece sets", Anarkali: "Anarkalis", Frock: "Frocks" };
const easeOut = [0.23, 1, 0.32, 1] as const;

/** Editorial interludes woven into the unfiltered grid. Copy restates what the owner says in the videos. */
const features = [
  { at: 6, video: "6DqsXnd5dDg", title: "Mul chanderi, lined in cotton", body: "Party sets with zardozi and knot work, light enough to wear all evening.", href: "/shop?fabric=Mul+chanderi", cta: "See the mul chanderis" },
  { at: 18, video: "7pXuYLck8As", title: "Frocks with a traditional border", body: "Narayanpet and jamdani weaves with deep gathers and full lining.", href: "/shop?style=Frock", cta: "See the frocks" },
  { at: 32, video: "tvmZH0PdDIA", title: "Mul cotton for long, warm days", body: "Breathable, lined, and embroidered in soft pastel shades.", href: "/shop?fabric=Mul+cotton", cta: "See the mul cottons" },
];

function matches(p: Product, q: string) {
  if (!q) return true;
  const hay = [p.name, p.fabric, p.style, p.summary, ...p.colours, ...p.occasions, ...p.details].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));
}

/** Reads the URL on the client. Must sit inside <Suspense>. */
export function ShopExplorer() {
  const params = useSearchParams();
  return <ShopView search={params.toString()} />;
}

/**
 * The shop UI for a given query string. Rendered on the server with an empty query as the
 * Suspense fallback, so the whole grid is in the static HTML before any JavaScript runs.
 */
export function ShopView({ search }: { search: string }) {
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [drawer, setDrawer] = useState(false);

  const style = params.get("style") ?? "";
  const occasion = params.get("occasion") ?? "";
  const fabric = params.get("fabric") ?? "";
  const sort = (params.get("sort") as Sort) || "new";
  const [query, setQuery] = useState(params.get("q") ?? "");

  // Keep the URL in step with the search box (debounced) so results can be shared.
  useEffect(() => {
    const id = setTimeout(() => {
      if ((params.get("q") ?? "") !== query) set({ q: query });
    }, 250);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  function set(next: Record<string, string>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    const qs = sp.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }

  const list = useMemo(() => {
    const out = products.filter(
      (p) => (!style || p.style === style) && (!occasion || p.occasions.includes(occasion as never)) && (!fabric || p.fabric === fabric) && matches(p, query),
    );
    if (sort === "new") return out.sort((a, b) => b.lastSeenDate.localeCompare(a.lastSeenDate));
    // Unpriced pieces always sort last, whichever direction.
    return out.sort((a, b) => {
      const pa = displayPrice(a),
        pb = displayPrice(b);
      if (pa === null) return 1;
      if (pb === null) return -1;
      return sort === "price-asc" ? pa - pb : pb - pa;
    });
  }, [style, occasion, fabric, sort, query]);

  const filtersActive = [occasion, fabric].filter(Boolean).length + (sort !== "new" ? 1 : 0);
  const anyActive = Boolean(style || occasion || fabric || query || sort !== "new");
  const showFeatures = !anyActive;

  return (
    <div>
      {/* Style tabs + tools */}
      <div className="relative z-20 border-y border-line bg-ivory md:sticky md:top-[4.75rem]">
        <div className="flex items-center gap-4 py-2">
          <div className="no-scrollbar -ml-1 flex flex-1 gap-1 overflow-x-auto" role="group" aria-label="Filter by style">
            {[{ v: "", l: "All pieces" }, ...styles.map((s) => ({ v: s, l: styleLabel[s] }))].map(({ v, l }) => (
              <button
                key={l}
                type="button"
                aria-pressed={style === v}
                onClick={() => set({ style: v })}
                className={`relative shrink-0 px-3 py-3 font-display text-[1.15rem] whitespace-nowrap transition-colors duration-200 md:text-[1.25rem] ${
                  style === v ? "text-wine" : "text-ink-soft hover:text-ink"
                }`}
              >
                {l}
                {style === v ? <motion.span layoutId="style-underline" className="absolute inset-x-3 bottom-1.5 h-px bg-wine" transition={{ duration: 0.3, ease: easeOut }} /> : null}
              </button>
            ))}
          </div>
          <label className="relative hidden w-64 lg:block">
            <span className="sr-only">Search the collection</span>
            <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              name="q"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jamdani, yellow, lining…"
              className="h-10 w-full border-b border-line bg-transparent pl-6 pr-6 text-[0.95rem] text-ink placeholder:text-ink-soft/70 focus:border-wine focus:outline-none"
              enterKeyHint="search"
            />
          </label>
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-ink/20 px-4 text-[0.88rem] font-semibold text-ink transition-colors hover:border-ink"
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.6} />
            <span className="hidden sm:inline">Filter and sort</span>
            <span className="sm:hidden">Filter</span>
            {filtersActive ? <span className="grid size-5 place-items-center rounded-full bg-wine text-[0.7rem] text-ivory">{filtersActive}</span> : null}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <label className="relative mt-4 block lg:hidden">
        <span className="sr-only">Search the collection</span>
        <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
        <input
          type="search"
          name="q"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search jamdani, yellow, lining…"
          className="h-11 w-full border-b border-line bg-transparent pl-6 text-[1rem] text-ink placeholder:text-ink-soft/70 focus:border-wine focus:outline-none"
          enterKeyHint="search"
        />
      </label>

      <div className="flex items-center justify-between py-6 text-sm text-ink-soft">
        <p aria-live="polite">
          {list.length} {list.length === 1 ? "piece" : "pieces"}
          {anyActive ? " match" : ""}
        </p>
        {anyActive ? (
          <button
            type="button"
            className="link-underline text-wine"
            onClick={() => {
              setQuery("");
              set({ style: "", occasion: "", fabric: "", q: "", sort: "" });
            }}
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <h2 className="sr-only">Products</h2>
      {list.length ? (
        <motion.ul layout className="grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:grid-cols-3 md:gap-x-6 md:gap-y-16">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.flatMap((p, i) => {
              const f = showFeatures ? features.find((x) => x.at === i) : undefined;
              const card = (
                <motion.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.4, ease: easeOut, delay: Math.min(i, 8) * 0.03 }}
                >
                  <ProductCard product={p} priority={i < 4} />
                </motion.li>
              );
              return f ? [<FeatureTile key={`feature-${f.at}`} {...f} />, card] : [card];
            })}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="border-y border-line px-6 py-20 text-center">
          <p className="font-display text-[2rem] text-ink">Nothing matches those filters</p>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">Try fewer filters, or tell us what you&apos;re looking for on WhatsApp. New pieces arrive every week.</p>
        </div>
      )}

      <FilterDrawer open={drawer} onOpenChange={setDrawer} occasion={occasion} fabric={fabric} sort={sort} set={set} count={list.length} />
    </div>
  );
}

function FeatureTile({ video, title, body, href, cta }: { video: string; title: string; body: string; href: string; cta: string }) {
  const p = byVideoId(video);
  return (
    <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="col-span-2 grid gap-5 bg-petal/70 md:grid-cols-[1fr_1fr] md:items-center md:gap-0">
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:h-full md:min-h-[26rem]">
        <Image src={editorialImage(p) ?? p.images[0].src} alt={leadAlt(p)} fill sizes="(min-width: 768px) 32vw, 96vw" className="object-cover" />
      </div>
      <div className="px-5 pb-8 md:px-10 md:py-10">
        <h3 className="font-display text-[2rem] leading-[1.02] text-ink md:text-[2.6rem]">{title}</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-ink-soft">{body}</p>
        <Link href={href} className="link-underline mt-5 inline-block text-[0.95rem] text-wine">{cta}</Link>
      </div>
    </motion.li>
  );
}

function FilterDrawer({
  open,
  onOpenChange,
  occasion,
  fabric,
  sort,
  set,
  count,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  occasion: string;
  fabric: string;
  sort: Sort;
  set: (n: Record<string, string>) => void;
  count: number;
}) {
  const wide = useWide();
  const row = (active: boolean) =>
    `flex min-h-11 w-full items-center justify-between py-2 text-left text-[0.98rem] transition-colors ${active ? "text-wine" : "text-ink hover:text-wine"}`;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence mode="wait">
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-50 bg-wine-deep/35 data-[state=closed]:pointer-events-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85svh] data-[state=closed]:pointer-events-none flex-col rounded-t-2xl bg-ivory md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[26rem] md:rounded-none"
                initial={wide ? { x: "100%" } : { y: "100%" }}
                animate={wide ? { x: 0 } : { y: 0 }}
                exit={wide ? { x: "100%" } : { y: "100%" }}
                transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              >
                <div className="flex items-center justify-between border-b border-line px-6 py-4">
                  <Dialog.Title className="font-display text-[1.6rem] text-ink">Filter and sort</Dialog.Title>
                  <Dialog.Close className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-petal" aria-label="Close filters">
                    <X className="size-5" strokeWidth={1.5} />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Narrow the collection by occasion and fabric, or change the order.</Dialog.Description>
                <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
                  <fieldset>
                    <legend className="text-[0.8rem] font-semibold tracking-[0.12em] text-ink-soft">SORT</legend>
                    <div className="mt-2 divide-y divide-line">
                      {(Object.keys(sortLabels) as Sort[]).map((s) => (
                        <button key={s} type="button" aria-pressed={sort === s} className={row(sort === s)} onClick={() => set({ sort: s === "new" ? "" : s })}>
                          {sortLabels[s]} {sort === s ? <Dot /> : null}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="mt-8">
                    <legend className="text-[0.8rem] font-semibold tracking-[0.12em] text-ink-soft">OCCASION</legend>
                    <div className="mt-2 divide-y divide-line">
                      {["", ...occasions].map((o) => (
                        <button key={o || "any"} type="button" aria-pressed={occasion === o} className={row(occasion === o)} onClick={() => set({ occasion: o })}>
                          {o || "Any occasion"} {occasion === o ? <Dot /> : null}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="mt-8">
                    <legend className="text-[0.8rem] font-semibold tracking-[0.12em] text-ink-soft">FABRIC</legend>
                    <label className="mt-3 block">
                      <span className="sr-only">Fabric</span>
                      <select
                        value={fabric}
                        onChange={(e) => set({ fabric: e.target.value })}
                        className="h-12 w-full border-b border-line bg-ivory text-[0.98rem] text-ink focus:border-wine focus:outline-none"
                      >
                        <option value="">All fabrics</option>
                        {fabrics.map((f) => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </label>
                  </fieldset>
                </div>
                <div className="safe-bottom flex gap-3 border-t border-line px-6 pt-4">
                  <button type="button" className="btn btn-ghost flex-1" onClick={() => set({ occasion: "", fabric: "", sort: "" })}>Reset</button>
                  <Dialog.Close className="btn btn-primary flex-[1.4]">Show {count} {count === 1 ? "piece" : "pieces"}</Dialog.Close>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/** True on tablet and desktop widths, where the drawer becomes a side panel. */
function useWide() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(min-width: 768px)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );
}

function Dot() {
  return <span className="size-2 rounded-full bg-wine" aria-hidden />;
}
