"use client";

import Image from "next/image";
import { useState, ViewTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import { editorialImage, type Product } from "@/lib/catalog";

/** Main image + thumbnails. Image 1 shares its view-transition name with the product card. */
export function Gallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  // Full-length frame first, then the watermark-free yoke crop (when there is one), then details.
  const crop = editorialImage(product);
  const imgs = crop
    ? [product.images[0], { ...product.images[0], src: crop, alt: `${product.name}, the yoke and dupatta up close` }, ...product.images.slice(1)]
    : product.images;
  return (
    <div className="md:grid md:grid-cols-[4.5rem_1fr] md:gap-4">
      <div className="relative order-2 aspect-[2/3] overflow-hidden rounded-[var(--radius-card)] bg-shell md:order-none md:col-start-2">
        <ViewTransition name={`product-${product.id}`} share="morph" default="none">
          <Image
            src={imgs[0].src}
            alt={imgs[0].alt}
            fill
            preload
            sizes="(min-width: 1024px) 44vw, (min-width: 768px) 55vw, 100vw"
            className={`object-cover transition-opacity duration-300 ${active === 0 ? "opacity-100" : "opacity-0"}`}
          />
        </ViewTransition>
        <AnimatePresence>
          {active > 0 ? (
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Image src={imgs[active].src} alt={imgs[active].alt} fill sizes="(min-width: 1024px) 44vw, (min-width: 768px) 55vw, 100vw" className="object-cover" />
            </motion.div>
          ) : null}
        </AnimatePresence>
        <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-ivory/85 px-2.5 py-1 text-[0.72rem] text-ink-soft backdrop-blur-sm">
          Still from our video
        </p>
      </div>

      <div className="mt-3 flex gap-2.5 md:order-none md:col-start-1 md:row-start-1 md:mt-0 md:flex-col" role="tablist" aria-label="Product photos">
        {imgs.map((im, i) => (
          <button
            key={im.src}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Show photo ${i + 1} of ${imgs.length}`}
            onClick={() => setActive(i)}
            className={`relative aspect-[2/3] w-[4.5rem] overflow-hidden rounded-lg border-2 transition-colors ${
              active === i ? "border-ink" : "border-transparent opacity-80 hover:opacity-100"
            }`}
          >
            <Image src={im.src} alt="" fill sizes="72px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
