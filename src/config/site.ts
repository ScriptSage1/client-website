/**
 * Central brand + contact configuration.
 *
 * Every value here was taken from the brand's own public channel (description,
 * video titles, on-screen watermark, or the owner speaking in a video). The
 * `source` notes say where. Anything marked `confirmed: false` must be checked
 * by the owner before public launch — see docs/LAUNCH_CHECKLIST.md.
 */

export const site = {
  name: "Ramanalayas",
  /** Used for absolute URLs (Open Graph, sitemap). Set NEXT_PUBLIC_SITE_URL on deploy. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Comfortable, colourful cotton sets, chanderis and frocks",
  description:
    "Ramanalayas is a women's clothing boutique in Nellore. Pure cotton, mul cotton and mul chanderi sets, anarkalis and frocks for daily, office and festive wear, shipped across India.",
  locale: "en_IN",

  contact: {
    /**
     * WhatsApp number, digits only with country code.
     * Source: channel description ("Watsapp: 9789469849"), 200+ video titles, and the
     * on-screen watermark in 2026 Shorts. Two titles carry a typo (…848, …989); ignored.
     */
    whatsapp: "919789469849",
    whatsappDisplay: "+91 97894 69849",
    whatsappConfirmed: false,
    instagramHandle: "ramanalayas",
    instagramUrl: "https://www.instagram.com/ramanalayas/",
    youtubeUrl: "https://www.youtube.com/@Ramanalayas",
    youtubeHandle: "@Ramanalayas",
  },

  store: {
    /**
     * Source: owner in videos MyTcOSrxqcQ (2026-03-28) and SL1csz-zzS4 (2026-10-11):
     * "Mini Bypass Road, Nellore, main road, first floor above Woodland, next to SB Homes,
     * opposite the TDP office". Opening announced for 1 April 2026 (nXxRCjECQlY).
     * Not cross-checked against a map listing; the owner should confirm the exact wording.
     */
    name: "Ramanalayas store",
    lines: ["First floor, above Woodland", "Mini Bypass Road, opposite TDP office", "Nellore, Andhra Pradesh"],
    short: "Mini Bypass Road, Nellore",
    mapsQuery: "Ramanalayas Mini Bypass Road Nellore",
    confirmed: false,
    /** Opening hours were never stated as regular hours, so none are shown. */
    hours: null as string | null,
  },

  /**
   * Ordering terms exactly as the owner states them in videos 2gbbjgold_E (2026-04-18) and
   * pFh331qovgQ (2026-03-22). Shown on the site as the brand's own terms; still listed in the
   * launch checklist for written confirmation.
   */
  ordering: {
    confirmed: false,
    points: [
      { title: "Free shipping across India", body: "Every order ships free anywhere in India." },
      { title: "Prepaid orders", body: "Cash on delivery isn't available." },
      {
        title: "Damage claims need an unboxing video",
        body: "There are no returns or exchanges. If a parcel arrives damaged, send us the parcel-opening video and we'll sort it out.",
      },
      {
        title: "Shopping from abroad or in bulk",
        body: "We have shipped to customers in the US and UK, and you can book a video call to see pieces in your size.",
      },
    ],
  },

  /**
   * Announcement strip. Neutral until the owner confirms shipping terms: it only says what the
   * channel visibly does (new stock posted every week).
   */
  announcement: "New pieces every week on Instagram and YouTube. Message us on WhatsApp to order.",
  announcementShort: "New pieces every week. Order on WhatsApp.",
  /** Ordering terms stay hidden on the site until the owner confirms them in writing. */
  showOrderingTerms: false,
} as const;

export type Site = typeof site;
