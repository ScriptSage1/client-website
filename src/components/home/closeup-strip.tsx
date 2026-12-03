"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Product } from "@/lib/catalog";

/**
 * A row of close-up frames (embroidery, weave, borders) that drifts a short way sideways as the
 * section crosses the viewport. Transform only; static under reduced motion.
 */
export function CloseupStrip({ items }: { items: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Starts at 0% so the server and client render the same transform before scrolling.
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const x = reduce ? 0 : drift;
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.ul style={{ x }} className="flex w-max gap-3 pl-[clamp(1rem,4vw,2.5rem)] md:gap-5">
        {items.map((p, i) => (
          <li key={p.id} className={i % 2 ? "mt-10 md:mt-16" : ""}>
            <Link href={`/shop/${p.slug}`} className="group block w-[44vw] max-w-[17rem] md:w-[19vw]">
              <div className="relative aspect-[2/3] overflow-hidden bg-shell">
                <Image
                  src={p.images[1].src}
                  alt={p.images[1].alt}
                  fill
                  sizes="(min-width: 768px) 19vw, 44vw"
                  className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2.5 text-[0.82rem] text-ink-soft">{p.fabric}</p>
            </Link>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
