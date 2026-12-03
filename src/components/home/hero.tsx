import Image from "next/image";
import Link from "next/link";
import { editorialImage, leadAlt, type Product } from "@/lib/catalog";
import { LineSprig } from "@/components/brand/ornaments";

/**
 * Campaign hero: three arched photographs rising from the foot of a deep-wine ground, the centre
 * arch raised. Hairline champagne sprigs frame it. CSS-only entrance (.rise / .unveil in
 * globals.css): it starts at first paint and never waits for JavaScript.
 */
export function Hero({ arches }: { arches: [Product, Product, Product] }) {
  const d = (s: number) => ({ ["--d" as string]: `${s}s` });
  return (
    <section className="relative isolate overflow-hidden bg-wine-deep text-ivory">
      <LineSprig className="rise pointer-events-none absolute -left-16 top-6 -z-10 h-[72%] text-champagne/35 md:left-[2%] md:h-[88%]" strokeWidth={1} />
      <LineSprig className="rise pointer-events-none absolute -right-14 bottom-[-4%] -z-10 hidden h-[64%] -scale-x-100 text-champagne/25 md:block" strokeWidth={1} />

      <div className="container-page flex min-h-[calc(100svh-6.25rem)] flex-col items-center pt-8 text-center md:min-h-[calc(100svh-7rem)] md:pt-9">
        <h1 style={d(0.06)} className="rise mt-2 max-w-[13ch] text-[2.35rem] leading-[0.98] text-ivory sm:text-[3.6rem] md:mt-4 md:max-w-[19ch] md:text-[4.4rem] lg:text-[5.1rem]">
          Everyday elegance, woven into every moment
        </h1>
        <p style={d(0.14)} className="rise mt-4 max-w-[34rem] font-display text-[1.1rem] italic leading-snug text-champagne sm:text-[1.25rem]">
          Cotton sets, chanderis and frocks from Nellore, picked one piece at a time.
        </p>
        <div style={d(0.22)} className="rise mt-6 flex items-center gap-5 sm:mt-7 sm:gap-3">
          <Link href="/shop" className="btn bg-ivory px-6 text-wine hover:bg-champagne-soft sm:px-7">
            Explore the collection
          </Link>
          <Link href="/about" className="link-underline text-[0.95rem] text-ivory sm:inline-flex sm:min-h-12 sm:items-center sm:rounded-full sm:border sm:border-ivory/35 sm:px-7 sm:font-semibold sm:[background-image:none] sm:hover:border-ivory">
            <span className="sm:hidden">Our story</span>
            <span className="hidden sm:inline">Discover Ramanalayas</span>
          </Link>
        </div>

        {/* The triptych. On phones the side arches run off the edges so the centre one can stay large. */}
        <div className="relative mt-auto w-[142%] max-w-[60rem] pt-8 sm:w-full md:pt-10">
          <div className="grid grid-cols-[1fr_1.5fr_1fr] items-end gap-2.5 sm:grid-cols-[1fr_1.32fr_1fr] sm:gap-4 md:gap-6">
            {arches.map((p, i) => (
              <Link
                key={p.id}
                href={`/shop/${p.slug}`}
                className={`group arch relative block overflow-hidden bg-wine ${i === 1 ? "aspect-[3/4] sm:aspect-[3/3.6]" : "aspect-[3/3.6] sm:aspect-[3/3]"}`}
                aria-label={p.name}
              >
                <Image
                  src={editorialImage(p) ?? p.images[0].src}
                  alt={leadAlt(p)}
                  fill
                  preload={i === 1}
                  fetchPriority={i === 1 ? "high" : "auto"}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 44vw"
                  className="settle object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
                <span style={d(0.08 + i * 0.08)} className="unveil absolute inset-0 bg-wine-deep" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
