import { jsonLd as ld } from "@/lib/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, PlayCircle, MessageCircle, Store, Ruler } from "lucide-react";
import {
  products,
  getProduct,
  productEnquiry,
  relatedProducts,
  displayPrice,
  formatDate,
  formatINR,
  timestampLabel,
  bestSource,
} from "@/lib/catalog";
import { site } from "@/config/site";
import { Gallery } from "@/components/product/gallery";
import { PriceTag } from "@/components/product/price";
import { ProductCard } from "@/components/product/product-card";
import { WhatsAppIcon } from "@/components/icons";
import { BootiBorder } from "@/components/brand/ornaments";
import { Reveal } from "@/components/motion/reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.summary} ${p.fabric ? p.fabric + ". " : ""}Enquire on WhatsApp for price, sizes and availability.`,
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title: p.name, description: p.summary, images: [{ url: p.images[0].src, width: 1080, height: 1620, alt: p.images[0].alt }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const price = displayPrice(p);
  const src = bestSource(p);
  const enquiry = productEnquiry(p);
  const related = relatedProducts(p, 4);

  // Structured data only for owner-approved products, so no unverified price or stock is published.
  const jsonLd =
    p.approvalStatus === "approved"
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.summary,
          image: p.images.map((i) => new URL(i.src, site.url).toString()),
          brand: { "@type": "Brand", name: site.name },
          sku: p.id,
          ...(price ? { offers: { "@type": "Offer", priceCurrency: "INR", price, url: new URL(`/shop/${p.slug}`, site.url).toString() } } : {}),
        }
      : null;

  return (
    <div className="container-page pb-28 md:pb-0">
      {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd)} /> : null}

      <nav className="pt-5 md:pt-8" aria-label="Breadcrumb">
        <Link href="/shop" className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink">
          <ChevronLeft className="size-4" /> Back to the collection
        </Link>
      </nav>

      <div className="mt-4 grid gap-8 md:mt-6 md:grid-cols-[1.2fr_1fr] md:gap-12 lg:gap-20">
        <Gallery product={p} />

        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-sm text-ink-soft">
            {p.style}
            {p.fabric ? ` in ${p.fabric.toLowerCase()}` : ""}
          </p>
          <h1 className="mt-3 text-[2.3rem] leading-[1.02] text-ink md:text-[3.2rem]">{p.name}</h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <PriceTag product={p} size="lg" />
          </div>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">
            Message us to check today&apos;s price and your size.{p.priceNote ? ` ${p.priceNote}` : ""}
          </p>

          <p className="mt-6 text-[1.02rem] leading-relaxed text-ink">{p.summary}</p>

          <dl className="mt-6 grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 border-y border-line py-5 text-[0.95rem]">
            {p.fabric ? (
              <>
                <dt className="text-ink-soft">Fabric</dt>
                <dd className="text-ink">{p.fabric}</dd>
              </>
            ) : null}
            <dt className="text-ink-soft">{p.colours.length > 1 ? "Colours" : "Colour"}</dt>
            <dd className="text-ink">{p.colours.join(", ")}</dd>
            <dt className="text-ink-soft">Sizes</dt>
            <dd className="text-ink">{p.sizes ? `${p.sizes}, as mentioned in the video` : "Ask us for available sizes"}</dd>
            {p.occasions.length ? (
              <>
                <dt className="text-ink-soft">Good for</dt>
                <dd className="text-ink">{p.occasions.join(", ")}</dd>
              </>
            ) : null}
          </dl>

          <a href={enquiry} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 hidden w-full md:flex">
            <WhatsAppIcon className="size-5" /> Ask about this piece on WhatsApp
          </a>
          <p className="mt-3 hidden text-center text-[0.8rem] text-ink-soft md:block">
            We&apos;ll reply with the current price, sizes in stock and more photos.
          </p>

          <section className="mt-8" aria-labelledby="details-h">
            <h2 id="details-h" className="font-sans text-[0.95rem] font-semibold text-ink">
              What the owner points out
            </h2>
            <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink">
              {p.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-dusty" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 space-y-3 bg-petal/60 p-5 text-[0.92rem] leading-relaxed text-ink">
            <p className="flex gap-3"><MessageCircle className="mt-0.5 size-5 shrink-0 text-rose" /> Message us about this piece and we&apos;ll confirm the price, your size and availability before you pay.</p>
            <p className="flex gap-3"><Ruler className="mt-0.5 size-5 shrink-0 text-rose" /> Not sure about fit? Ask for measurements or a video call.</p>
            <p className="flex gap-3"><Store className="mt-0.5 size-5 shrink-0 text-rose" /> Or see it in person at our store in Nellore.</p>
          </div>

          <a
            href={src?.timestamp != null ? src.videoUrl : p.video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center gap-3 border-y border-line py-4 transition-colors hover:border-wine"
          >
            <PlayCircle className="size-8 shrink-0 text-rose" strokeWidth={1.4} />
            <span className="text-[0.9rem] leading-snug">
              <span className="block font-medium text-ink">See it in our video</span>
              <span className="text-ink-soft">
                {formatDate(p.video.uploadDate)}
                {src?.timestamp != null ? `, price at ${timestampLabel(src.timestamp)}` : ""}
              </span>
            </span>
          </a>
          <p className="mt-3 text-[0.75rem] text-ink-soft">Ref. {p.id.toUpperCase()}</p>
        </div>
      </div>

      {related.length ? (
        <section className="mt-20 md:mt-28" aria-labelledby="related-h">
          <BootiBorder className="mb-12 block text-dusty/50" />
          <h2 id="related-h" className="text-[2.3rem] text-ink md:text-[3.4rem]">You may also like</h2>
          <Reveal className="mt-10 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </Reveal>
        </section>
      ) : null}

      {/* Mobile sticky enquiry bar */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-4 pt-3 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.82rem] text-ink-soft">{p.name}</p>
            <p className="text-[0.95rem] font-semibold text-ink">{price !== null ? formatINR(price) : <PriceTag product={p} />}</p>
          </div>
          <a href={enquiry} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0 px-5">
            <WhatsAppIcon className="size-5" /> Enquire
          </a>
        </div>
      </div>
    </div>
  );
}
