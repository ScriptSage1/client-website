import Image from "next/image";
import Link from "next/link";
import { products, whatsappLink, byVideoId, editorialImage, leadAlt, type Product } from "@/lib/catalog";
import { site } from "@/config/site";
import { jsonLd } from "@/lib/json-ld";
import { Hero } from "@/components/home/hero";
import { CloseupStrip } from "@/components/home/closeup-strip";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/motion/reveal";
import { BootiBorder, LineSprig } from "@/components/brand/ornaments";
import { WhatsAppIcon, InstagramIcon, YouTubeIcon } from "@/components/icons";

const hello = whatsappLink("Hi Ramanalayas! I'd like to know more about your collection.");
const ed = (p: Product) => editorialImage(p) ?? p.images[0].src;

/** A photograph tile with its title set inside the frame. */
function EditTile({ p, title, note, href, className = "", sizes }: { p: Product; title: string; note: string; href: string; className?: string; sizes: string }) {
  return (
    <Link href={href} className={`group relative block overflow-hidden bg-shell ${className}`}>
      <Image src={ed(p)} alt={leadAlt(p)} fill sizes={sizes} className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-wine-deep/75 to-transparent" aria-hidden />
      <span className="absolute inset-x-5 bottom-5 text-ivory md:inset-x-7 md:bottom-7">
        <span className="block font-display text-[1.9rem] leading-none md:text-[2.6rem]">{title}</span>
        <span className="mt-2 block text-[0.9rem] text-ivory/80">{note}</span>
      </span>
    </Link>
  );
}

export default function Home() {
  const arches: [Product, Product, Product] = [byVideoId("E00RrLid_Z8"), byVideoId("hfVQLtlu7_o"), byVideoId("_04hlVYNWhM")];
  const latest = [...products].sort((a, b) => b.lastSeenDate.localeCompare(a.lastSeenDate)).slice(0, 10);
  const closeups = ["E00RrLid_Z8", "Po_Hs8FCp7o", "ylHFnkhEq64", "uoVull50zSg", "tvmZH0PdDIA", "OS76ZTUT11s", "CYDPxPslTJw"].map(byVideoId);
  const reels = ["7pXuYLck8As", "dBKYhXJp3f8", "gwqpQ15_39I", "YGIDhx2gCyc"].map(byVideoId);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: site.name,
    url: site.url,
    description: site.description,
    sameAs: [site.contact.instagramUrl, site.contact.youtubeUrl],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(orgLd)} />
      <Hero arches={arches} />

      {/* 1. The edit: three collections, one large and two stacked */}
      <section className="container-page pt-20 md:pt-28" aria-labelledby="edit-h">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 id="edit-h" className="max-w-[14ch] text-[2.5rem] text-ink md:text-[4rem]">Three ways to wear Ramanalayas</h2>
          <Link href="/shop" className="link-underline justify-self-start pb-2 text-[0.95rem] text-wine md:justify-self-end">
            See all {products.length} pieces
          </Link>
        </div>
        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-[1.25fr_1fr] md:grid-rows-2 md:gap-4">
          <Reveal className="md:row-span-2">
            <EditTile p={byVideoId("YGIDhx2gCyc")} title="Mul chanderi" note="Cotton-lined sets for festivals and haldis" href="/shop?fabric=Mul+chanderi" className="aspect-[4/5] md:aspect-auto md:h-full" sizes="(min-width: 768px) 55vw, 100vw" />
          </Reveal>
          <Reveal delay={0.08}>
            <EditTile p={byVideoId("-sqyrsa1Rng")} title="Everyday cottons" note="Pure cotton for long days at work and college" href="/shop?occasion=Daily+wear" className="aspect-[4/3] md:aspect-[16/10]" sizes="(min-width: 768px) 44vw, 100vw" />
          </Reveal>
          <Reveal delay={0.14}>
            <EditTile p={byVideoId("84Ykubu_tZ0")} title="Frocks" note="Jamdani, Narayanpet and kalamkari" href="/shop?style=Frock" className="aspect-[4/3] md:aspect-[16/10]" sizes="(min-width: 768px) 44vw, 100vw" />
          </Reveal>
        </div>
      </section>

      {/* 2. Just arrived: a rail of larger cards */}
      <section className="pt-24 md:pt-32" aria-labelledby="new-h">
        <div className="container-page flex items-end justify-between gap-6">
          <div>
            <h2 id="new-h" className="text-[2.5rem] text-ink md:text-[4rem]">Just arrived</h2>
            <p className="mt-3 max-w-md text-ink-soft">The latest pieces from our weekly videos.</p>
          </div>
          <Link href="/shop" className="link-underline hidden shrink-0 pb-2 text-[0.95rem] text-wine sm:inline">Shop new arrivals</Link>
        </div>
        <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[clamp(1rem,4vw,2.5rem)] px-[clamp(1rem,4vw,2.5rem)] pb-2 md:gap-6">
          {latest.map((p) => (
            <li key={p.id} className="w-[62vw] shrink-0 snap-start sm:w-[38vw] md:w-[27vw] xl:w-[21vw]">
              <ProductCard product={p} sizes="(min-width: 1280px) 21vw, (min-width: 768px) 27vw, 62vw" />
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Daily versus festive */}
      <section className="mt-24 grid md:mt-32 md:grid-cols-2" aria-label="Everyday and festive">
        {[
          { tone: "bg-sage-soft text-ink", sub: "text-sage-ink", title: "For every day", body: "Breathable pure cotton, Jaipur cotton and mul cotton, in prints and pastels you can wear to work, to college and at home.", href: "/shop?occasion=Daily+wear", cta: "Shop everyday wear", imgs: ["Kdbm7FEvlrM", "or_AfSH90j0"] },
          { tone: "bg-wine text-ivory", sub: "text-champagne", title: "For the festive days", body: "Mul chanderis with zardozi and sequins, jamdani weaves and organza dupattas, for festivals, haldis and temple visits.", href: "/shop?occasion=Festive+%26+party", cta: "Shop festive wear", imgs: ["6DqsXnd5dDg", "j5eLm0a0Jv8"] },
        ].map((b) => (
          <div key={b.title} className={`relative overflow-hidden px-[clamp(1rem,4vw,3rem)] py-14 md:py-20 ${b.tone}`}>
            <div className="relative mx-auto grid max-w-xl grid-cols-[1.15fr_1fr] items-end gap-3">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={ed(byVideoId(b.imgs[0]))} alt={leadAlt(byVideoId(b.imgs[0]))} fill sizes="(min-width: 768px) 25vw, 52vw" className="object-cover" />
              </div>
              <div className="arch relative mb-10 aspect-[3/4] overflow-hidden">
                <Image src={ed(byVideoId(b.imgs[1]))} alt={leadAlt(byVideoId(b.imgs[1]))} fill sizes="(min-width: 768px) 20vw, 44vw" className="object-cover" />
              </div>
            </div>
            <div className="mx-auto mt-10 max-w-xl">
              <h2 className="text-[2.3rem] leading-none md:text-[3.2rem]">{b.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed opacity-80">{b.body}</p>
              <Link href={b.href} className={`link-underline mt-6 inline-block text-[0.95rem] ${b.sub}`}>{b.cta}</Link>
            </div>
          </div>
        ))}
      </section>

      {/* 4. The close-up moment */}
      <section className="pt-24 md:pt-32" aria-labelledby="close-h">
        <div className="container-page grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <h2 id="close-h" className="max-w-[15ch] text-[2.5rem] text-ink md:text-[4rem]">Every piece shown up close, on camera</h2>
          <p className="max-w-md leading-relaxed text-ink-soft md:justify-self-end">
            Each new set goes up on YouTube and Instagram in Telugu: the yoke, the weave, the lining, the length of the dupatta. These frames come straight from those videos.
          </p>
        </div>
        <div className="mt-12 md:mt-16">
          <CloseupStrip items={closeups} />
        </div>
      </section>

      {/* 5. Brand story with the name set large */}
      <section className="container-page pt-28 md:pt-40" aria-labelledby="story-h">
        <p aria-hidden className="select-none overflow-hidden text-center font-display text-[15vw] leading-[0.85] tracking-[-0.035em] whitespace-nowrap text-wine xl:text-[14.5rem]">Ramanalayas</p>
        <BootiBorder className="mt-8 block text-dusty/60" />
        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <Reveal className="relative">
            <div className="arch relative aspect-[3/4] w-[80%] overflow-hidden bg-petal">
              <Image src="/images/store/store-tables.webp" alt="Folded cotton and chanderi sets with Ramanalayas swing tags on a display table in the store" fill sizes="(min-width: 768px) 36vw, 80vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 right-0 w-[56%] overflow-hidden border-[6px] border-ivory">
              <Image src="/images/store/store-shelves.webp" alt="Shelves of folded dress sets in many colours at the Ramanalayas store" width={1080} height={432} sizes="(min-width: 768px) 22vw, 56vw" className="h-auto w-full" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="md:pt-10">
            <h2 id="story-h" className="text-[2.3rem] leading-[1.02] text-ink md:text-[3.2rem]">A boutique that began with a question in the comments</h2>
            <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
              <p>
                Viewers of Haritha Reddy&apos;s food channel kept asking where her dresses came from. In November 2024 she started Ramanalayas to bring
                them the kind of clothes she likes to wear herself: comfortable, decent cottons, with chanderis for the festive days.
              </p>
              <p>Every fabric and dress is personally selected. In April 2026 the store opened in Nellore.</p>
            </div>
            <Link href="/about" className="btn btn-primary mt-8">Read our story</Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Watch */}
      <section className="container-page pt-32 md:pt-40" aria-labelledby="watch-h">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-16">
          <div>
            <h2 id="watch-h" className="text-[2.5rem] leading-[1.02] text-ink md:text-[3.4rem]">See it worn before you order</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">New stock goes up as Shorts on YouTube and reels on Instagram, several times a week.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.contact.youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><YouTubeIcon className="size-5" /> Watch on YouTube</a>
              <a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><InstagramIcon className="size-5" /> @{site.contact.instagramHandle}</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {reels.map((p, i) => (
              <a key={p.id} href={p.video.url} target="_blank" rel="noopener noreferrer" className={`group relative aspect-[9/16] overflow-hidden bg-shell ${i % 2 ? "sm:mt-12" : ""}`} aria-label={`Watch the video for ${p.name} on YouTube`}>
                <Image src={p.images[0].src} alt="" fill sizes="(min-width: 640px) 18vw, 46vw" className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-deep/80 to-transparent p-3 text-[0.8rem] text-ivory">Watch</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Visit and enquire */}
      <section className="container-page pt-28 md:pt-36" aria-labelledby="visit-h">
        <div className="relative overflow-hidden bg-wine px-6 py-14 text-ivory md:px-16 md:py-20">
          <LineSprig className="pointer-events-none absolute -right-8 -top-6 h-[120%] text-champagne/25" />
          <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <h2 id="visit-h" className="max-w-[14ch] text-[2.5rem] leading-[1.02] md:text-[3.6rem]">Ask us about any piece</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-ivory/75">
                There&apos;s no checkout here. Send us a message about anything you like and we&apos;ll reply with today&apos;s price, the sizes in stock and more photos.
              </p>
              <a href={hello} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-ivory text-wine hover:bg-champagne-soft">
                <WhatsAppIcon className="size-5" /> Message {site.contact.whatsappDisplay}
              </a>
            </div>
            <div className="border-t border-ivory/20 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="font-display text-[1.6rem] italic text-champagne">Visit the store</p>
              <address className="mt-3 not-italic leading-relaxed text-ivory/85">
                {site.store.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <Link href="/contact" className="link-underline mt-4 inline-block text-[0.95rem]">Directions and contact</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
