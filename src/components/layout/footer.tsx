import Link from "next/link";
import { site } from "@/config/site";
import { BootiBorder, LineSprig } from "@/components/brand/ornaments";
import { WhatsAppIcon, InstagramIcon, YouTubeIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden bg-wine-deep text-ivory">
      <BootiBorder className="block text-champagne/45" />
      <LineSprig className="pointer-events-none absolute -right-6 top-16 h-80 text-champagne/20 md:h-[26rem]" />
      <div className="container-page relative grid gap-12 pb-10 pt-16 sm:grid-cols-2 md:pt-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-display text-[2.6rem] leading-none text-ivory">Ramanalayas</p>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-ivory/70">
            Cotton sets, chanderis and frocks from Nellore, picked one piece at a time and shown on camera before they reach you.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-[0.8rem] font-semibold tracking-[0.14em] text-champagne">SHOP</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ivory/80">
            <li><Link className="link-underline" href="/shop">The collection</Link></li>
            <li><Link className="link-underline" href="/shop?style=3-piece+set">3-piece sets</Link></li>
            <li><Link className="link-underline" href="/shop?style=Frock">Frocks</Link></li>
            <li><Link className="link-underline" href="/shop?occasion=Office+wear">Office wear</Link></li>
            <li><Link className="link-underline" href="/shop?occasion=Festive+%26+party">Festive &amp; party</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-[0.8rem] font-semibold tracking-[0.14em] text-champagne">VISIT</h2>
          <address className="mt-4 space-y-1 text-[0.95rem] not-italic leading-relaxed text-ivory/80">
            {site.store.lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <Link href="/contact" className="link-underline mt-3 inline-block text-[0.95rem] text-ivory">Directions and contact</Link>
        </div>
        <div>
          <h2 className="font-sans text-[0.8rem] font-semibold tracking-[0.14em] text-champagne">TALK TO US</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem] text-ivory/80">
            <li><a className="inline-flex items-center gap-2.5 hover:text-ivory" href={whatsappLink("Hi Ramanalayas!")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> {site.contact.whatsappDisplay}</a></li>
            <li><a className="inline-flex items-center gap-2.5 hover:text-ivory" href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon className="size-5" /> @{site.contact.instagramHandle}</a></li>
            <li><a className="inline-flex items-center gap-2.5 hover:text-ivory" href={site.contact.youtubeUrl} target="_blank" rel="noopener noreferrer"><YouTubeIcon className="size-5" /> {site.contact.youtubeHandle}</a></li>
          </ul>
        </div>
      </div>
      {/* Decorative watermark of the name, drawn as generated content so it is not read or checked as text. */}
      <div aria-hidden className="container-page select-none text-center font-display text-[17vw] leading-[0.78] tracking-[-0.035em] text-ivory/[0.07] before:content-['Ramanalayas'] lg:text-[13.5rem]" />
      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-2 py-6 text-[0.8rem] text-ivory/60 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p>© {new Date().getFullYear()} Ramanalayas, Nellore</p>
          <p>Prices shown are from our videos. Message us for today&apos;s price, sizes and availability.</p>
          <p>Product photos are our own pieces. Lifestyle and collection photos are from Unsplash and show other garments.</p>
        </div>
      </div>
    </footer>
  );
}
