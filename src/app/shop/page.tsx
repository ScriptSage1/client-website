import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopExplorer, ShopView } from "@/components/shop/shop-explorer";
import { products } from "@/lib/catalog";
import { LineSprig } from "@/components/brand/ornaments";

export const metadata: Metadata = {
  title: "The collection",
  description:
    "Cotton sets, mul chanderi and jamdani suits, anarkalis, co-ords and frocks from Ramanalayas, Nellore. Search by fabric, style or occasion and enquire on WhatsApp.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <div className="container-page">
      <header className="relative grid gap-6 pb-10 pt-10 md:grid-cols-[1.4fr_1fr] md:items-end md:pb-14 md:pt-16">
        <LineSprig className="pointer-events-none absolute -top-2 right-0 hidden h-56 text-dusty/50 md:block" />
        <h1 className="text-[3.2rem] leading-[0.95] text-ink md:text-[5.6rem]">The collection</h1>
        <p className="max-w-md leading-relaxed text-ink-soft md:pb-3">
          {products.length} pieces from our recent videos, from everyday cottons to festive chanderis. Prices come from those videos; message us for
          today&apos;s price and your size.
        </p>
      </header>
      <Suspense fallback={<ShopView search="" />}>
        <ShopExplorer />
      </Suspense>
    </div>
  );
}
