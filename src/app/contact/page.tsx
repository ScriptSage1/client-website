import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/catalog";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { WhatsAppIcon, InstagramIcon, YouTubeIcon } from "@/components/icons";
import { Divider } from "@/components/brand/ornaments";

export const metadata: Metadata = {
  title: "Visit & contact",
  description: "Message Ramanalayas on WhatsApp or Instagram, or visit the store on Mini Bypass Road, Nellore.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.store.mapsQuery)}`;
  return (
    <div className="container-page pt-10 md:pt-16">
      <h1 className="text-[3.2rem] leading-[0.95] text-ink md:text-[5.6rem]">Visit &amp; contact</h1>
      <p className="mt-3 max-w-xl text-lg text-ink-soft">The quickest way to reach us is WhatsApp. Send a screenshot of any piece you like.</p>

      <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div className="space-y-5">
          <a
            href={whatsappLink("Hi Ramanalayas!")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border-b border-line py-5 transition-colors hover:border-ink"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-ivory"><WhatsAppIcon className="size-6" /></span>
            <span>
              <span className="block font-semibold text-ink">WhatsApp</span>
              <span className="text-ink-soft">{site.contact.whatsappDisplay}</span>
            </span>
          </a>
          <a
            href={site.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border-b border-line py-5 transition-colors hover:border-ink"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-petal text-rose-ink"><InstagramIcon className="size-6" /></span>
            <span>
              <span className="block font-semibold text-ink">Instagram</span>
              <span className="text-ink-soft">@{site.contact.instagramHandle}, DMs open for orders</span>
            </span>
          </a>
          <a
            href={site.contact.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border-b border-line py-5 transition-colors hover:border-ink"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-ink"><YouTubeIcon className="size-6" /></span>
            <span>
              <span className="block font-semibold text-ink">YouTube</span>
              <span className="text-ink-soft">{site.contact.youtubeHandle}, new stock every week</span>
            </span>
          </a>

          <div className="bg-wine p-7 text-ivory">
            <h2 className="flex items-center gap-2 font-sans text-base font-semibold text-ivory">
              <MapPin className="size-5 text-champagne" /> The store
            </h2>
            <address className="mt-3 not-italic leading-relaxed text-ivory/85">
              {site.store.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a href={maps} target="_blank" rel="noopener noreferrer" className="link-underline mt-4 inline-block text-[0.95rem] text-champagne">
              Open in Google Maps
            </a>
            <p className="mt-3 text-[0.85rem] text-ivory/65">Please message us for today&apos;s opening hours before you visit.</p>
          </div>
        </div>

        <section aria-labelledby="enquire-h">
          <h2 id="enquire-h" className="text-[1.9rem] text-ink md:text-[2.3rem]">Send an enquiry</h2>
          <p className="mt-2 text-ink-soft">Fill in what you can and we&apos;ll pick up the conversation on WhatsApp.</p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </section>
      </div>

      {site.showOrderingTerms ? (
      <section className="mt-20 md:mt-28" aria-labelledby="terms-h">
        <Divider className="mx-auto max-w-[10rem]" />
        <h2 id="terms-h" className="mt-8 text-center text-[1.9rem] text-ink md:text-[2.4rem]">Before you order</h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2">
          {site.ordering.points.map((pt) => (
            <div key={pt.title} className="rounded-[var(--radius-card)] border border-line p-6">
              <h3 className="font-sans text-[1.02rem] font-semibold text-ink">{pt.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{pt.body}</p>
            </div>
          ))}
        </div>
      </section>
      ) : null}
    </div>
  );
}
