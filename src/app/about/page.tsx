import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products, editorialImage, leadAlt } from "@/lib/catalog";
import { site } from "@/config/site";
import { Blossom, LineSprig, BootiBorder } from "@/components/brand/ornaments";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "How Ramanalayas began: Haritha Reddy's clothing brand, started in November 2024 after viewers asked about her dresses, now a store on Mini Bypass Road, Nellore.",
  alternates: { canonical: "/about" },
};

/**
 * Every statement on this page comes from the owner's own videos or channel description:
 * QxCv4INniWE (14 Nov 2024, "About my new business"), zYyd1cc95_s, nXxRCjECQlY, MyTcOSrxqcQ
 * (store announcements, March 2026) and TN5ts8KBCqA (international shipping, Oct 2026).
 */
export default function AboutPage() {
  const portrait = products.find((p) => p.video.id === "E00RrLid_Z8")!;
  return (
    <div>
      <section className="container-page relative overflow-hidden pb-10 pt-10 md:pb-16 md:pt-16">
        <LineSprig className="pointer-events-none absolute right-0 top-6 hidden h-64 text-dusty/60 md:block" />
        <h1 className="max-w-[14ch] text-[3.2rem] leading-[0.95] text-ink md:text-[5.6rem]">Clothes we would wear ourselves</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Ramanalayas is a women&apos;s clothing brand from Nellore, started by Haritha Reddy. Comfortable, colourful and decent, for daily wear,
          casual wear and office wear.
        </p>
      </section>

      <section className="container-page grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <Reveal>
          <div className="arch relative aspect-[3/4] w-full max-w-md bg-petal">
            <Image src={editorialImage(portrait) ?? portrait.images[0].src} alt={leadAlt(portrait)} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
          </div>
        </Reveal>

        <div className="space-y-12 text-[1.05rem] leading-relaxed text-ink-soft md:pt-6">
          <Reveal>
            <h2 className="text-[1.8rem] text-ink md:text-[2.2rem]">It started with a question in the comments</h2>
            <p className="mt-4">
              Many people first met Haritha on her YouTube food channel, Lights On Food. Half the comments, she says, were about what she was
              wearing: where did you buy that dress? She loves stitching and designs some of her own clothes, so there was often no link to share.
            </p>
            <p className="mt-4">
              In November 2024 she started Ramanalayas to bring her viewers the clothes she would pick for herself: cotton first, comfortable and
              decent, the kind you can wear to college or the office, or around the house. Plenty of shops sell party wear, she noticed; trusted
              everyday cottons are harder to find.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="text-[1.8rem] text-ink md:text-[2.2rem]">Every piece shown, not just photographed</h2>
            <p className="mt-4">
              New stock goes up on YouTube and Instagram as short videos, in Telugu. Haritha wears the set, turns to show the back, opens out the
              dupatta and talks you through the fabric, the lining, the cut and the sizes that have come in. That is where the photographs on
              this site come from.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="text-[1.8rem] text-ink md:text-[2.2rem]">A store in Nellore</h2>
            <p className="mt-4">
              Customers kept asking for a place to see the clothes in person. The Ramanalayas store opened on 1 April 2026 on Mini Bypass Road,
              Nellore, with daily-wear cottons on one side and, since Dasara, a section of premium and party-wear mul chanderis.
            </p>
            <p className="mt-4">
              Orders still come in from everywhere, on WhatsApp and Instagram. Pieces have gone to customers in the US and the UK, and you can book
              a video call to see sets in your size.
            </p>
          </Reveal>

          <Reveal>
            <BootiBorder className="block max-w-xs text-dusty/60" />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">Browse the collection</Link>
              <Link href="/contact" className="btn btn-ghost">Visit the store</Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm">
              <Blossom className="size-4 text-blush" />
              Follow along on{" "}
              <a className="link-underline text-ink" href={site.contact.youtubeUrl} target="_blank" rel="noopener noreferrer">YouTube</a> and{" "}
              <a className="link-underline text-ink" href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
