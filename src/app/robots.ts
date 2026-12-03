import type { MetadataRoute } from "next";
export const dynamic = "force-static";

import { site } from "@/config/site";

/**
 * Indexing stays off until the owner approves the launch (photos, prices, contact details).
 * Set NEXT_PUBLIC_ALLOW_INDEXING=true on the production deployment to open it up.
 */
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${site.url.replace(/\/$/, "")}/sitemap.xml`,
  };
}
