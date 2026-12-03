import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
export const dynamic = "force-static";

import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.6 },
    ...products.map((p) => ({ url: `${base}/shop/${p.slug}`, lastModified: p.lastSeenDate, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
