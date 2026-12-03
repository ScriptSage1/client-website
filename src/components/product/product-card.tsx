import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Product } from "@/lib/catalog";
import { editorialImage, isNewArrival, leadAlt, productEnquiry } from "@/lib/catalog";
import { PriceTag } from "./price";
import { WhatsAppIcon } from "@/components/icons";

/**
 * Product card: the photograph carries the card. Square-edged image, a quiet second photo on
 * hover-capable screens, name and fabric beneath, price below. The hero image shares a
 * view-transition name with the product page so it morphs on navigation.
 */
export function ProductCard({
  product,
  priority = false,
  sizes,
  morph = true,
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  morph?: boolean;
}) {
  const [hero] = product.images;
  // Lead with the watermark-free yoke crop where one exists; the full-length frame shows on hover
  // (and first on the product page). Cropping only, never retouching.
  const crop = editorialImage(product);
  const primary = crop ?? hero.src;
  const secondary = crop ? hero.src : product.images[1]?.src;
  const s = sizes ?? "(min-width: 768px) 31vw, 48vw";
  return (
    <article className="group relative">
      <Link href={`/shop/${product.slug}`} className="block focus-visible:outline-offset-4">
        <div className="relative aspect-[4/5] overflow-hidden bg-shell">
          <ViewTransition name={morph ? `product-${product.id}` : undefined} share={morph ? "morph" : undefined} default="none">
            <Image
              src={primary}
              alt={leadAlt(product)}
              fill
              sizes={s}
              preload={priority}
              loading={priority ? "eager" : "lazy"}
              className={`object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03] ${crop ? "" : "object-top"}`}
            />
          </ViewTransition>
          {secondary ? (
            <Image
              src={secondary}
              alt=""
              aria-hidden
              fill
              sizes={s}
              loading="lazy"
              className="hidden object-cover object-top opacity-0 transition-opacity duration-500 [@media(hover:hover)]:block [@media(hover:hover)]:group-hover:opacity-100"
            />
          ) : null}
          {isNewArrival(product) ? (
            <span className="absolute left-0 top-3 bg-ivory px-2.5 py-1 font-display text-[0.82rem] italic text-wine">New arrival</span>
          ) : null}
        </div>
        <div className="mt-3.5 pr-11">
          <h3 className="line-clamp-2 font-sans text-[0.92rem] font-medium leading-snug text-ink md:text-[0.95rem]">{product.name}</h3>
          <p className="mt-1 text-[0.8rem] text-ink-soft">{product.fabric}</p>
          <p className="mt-1.5">
            <PriceTag product={product} />
          </p>
        </div>
      </Link>
      <a
        href={productEnquiry(product)}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 right-0 grid size-10 place-items-center rounded-full text-wine transition-colors duration-200 hover:bg-wine hover:text-ivory"
        aria-label={`Ask about ${product.name} on WhatsApp`}
      >
        <WhatsAppIcon className="size-[1.15rem]" />
      </a>
    </article>
  );
}
