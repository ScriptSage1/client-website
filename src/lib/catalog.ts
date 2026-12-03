/**
 * Product catalogue access. The data lives in src/data/products.json, which is generated from
 * research/PRODUCT_CATALOG.json by `npm run catalog` (see docs/PROJECT_REPORT.md → "Updating the
 * catalogue"). Edit the research catalogue, not the generated file.
 */
import data from "@/data/products.json";
import { site } from "@/config/site";

export type PriceConfidence = "high" | "medium" | "low" | "estimate";
export type Style = "3-piece set" | "Co-ord set" | "2-piece set" | "Anarkali" | "Frock";
export type Occasion = "Daily wear" | "Office wear" | "Casual & outings" | "Festive & party";

export interface PriceSource {
  videoId: string;
  videoUrl: string;
  uploadDate: string;
  /** Seconds into the video where the price is spoken, or null when it comes only from the title. */
  timestamp: number | null;
  kind: "title" | "speech" | "on-screen";
  amount: number | null;
  transcriptExcerpt: string;
}

export interface ProductImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Video frame this image was extracted from. */
  frame: { videoId: string; timestamp: number };
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  summary: string;
  style: Style;
  occasions: Occasion[];
  fabric: string | null;
  colours: string[];
  sizes: string | null;
  details: string[];
  price: number | null;
  currency: "INR";
  priceConfidence: PriceConfidence | null;
  /** Every price seen for this design, newest first. */
  priceSources: PriceSource[];
  priceNote: string | null;
  images: ProductImage[];
  video: { id: string; url: string; title: string; uploadDate: string };
  duplicates: { videoId: string; videoUrl: string; uploadDate: string; timestamp: number; note: string }[];
  availability: "unknown";
  approvalStatus: "pending" | "approved";
  imageRights: "pending-owner-approval" | "approved";
  lastSeenDate: string;
  featured?: boolean;
}

export const products = (data as unknown as { products: Product[] }).products;

export const styles: Style[] = ["3-piece set", "Co-ord set", "2-piece set", "Anarkali", "Frock"];
export const occasions: Occasion[] = ["Daily wear", "Office wear", "Casual & outings", "Festive & party"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Price shown on the site. Quoted prices show as-is; estimates and conflicting quotes are marked approximate. */
export function displayPrice(p: Product): number | null {
  return p.price;
}
export function isApproxPrice(p: Product) {
  return p.priceConfidence !== "high";
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export function formatINR(n: number) {
  return inr.format(n);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export function timestampLabel(sec: number) {
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
}

/** wa.me link with a URL-encoded, pre-filled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productEnquiry(p: Product) {
  return whatsappLink(
    `Hi Ramanalayas! I'm interested in ${p.name} (${p.id.toUpperCase()}). Could you please confirm its current price, sizes and availability?`,
  );
}

/** The clearest price source to show a shopper: spoken (with timestamp) beats on-screen beats title. */
export function bestSource(p: Product) {
  const order = { speech: 0, "on-screen": 1, title: 2 } as const;
  return [...p.priceSources].filter((s) => s.videoId === p.video.id).sort((a, b) => order[a.kind] - order[b.kind])[0] ?? null;
}

export function relatedProducts(p: Product, n = 4) {
  const score = (q: Product) =>
    (q.style === p.style ? 2 : 0) + (q.fabric && q.fabric === p.fabric ? 2 : 0) + q.occasions.filter((o) => p.occasions.includes(o)).length;
  return products
    .filter((q) => q.id !== p.id)
    .sort((a, b) => score(b) - score(a) || b.lastSeenDate.localeCompare(a.lastSeenDate))
    .slice(0, n);
}

export const fabrics = Array.from(new Set(products.map((p) => p.fabric).filter(Boolean) as string[])).sort();

import editorialIds from "@/data/editorial.json";
const editorialSet = new Set(editorialIds as string[]);
/** Watermark-free 4:5 crop (yoke to waist) when one exists for this product. */
export function editorialImage(p: Product): string | null {
  return editorialSet.has(p.id) ? `/images/editorial/${p.id}.webp` : null;
}
export const byVideoId = (id: string) => products.find((p) => p.video.id === id)!;

const newestUpload = products.reduce((m, p) => (p.video.uploadDate > m ? p.video.uploadDate : m), "");
/** "New arrival" only for pieces whose video went up within 30 days of the newest upload. */
export function isNewArrival(p: Product) {
  return (Date.parse(newestUpload) - Date.parse(p.video.uploadDate)) / 864e5 <= 30;
}
/** Alt text for whichever image leads: the yoke crop or the full-length frame. */
export function leadAlt(p: Product) {
  return editorialImage(p) ? `${p.name}, the yoke and dupatta up close` : p.images[0].alt;
}
