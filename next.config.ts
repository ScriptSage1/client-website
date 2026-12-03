import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

// GitHub Pages build (set in .github/workflows/pages.yml): static HTML served under /client-website,
// no image optimisation server and no custom headers.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/client-website" : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { loader: "custom", loaderFile: "./src/lib/pages-image-loader.ts" },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          qualities: [75],
          deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600],
          localPatterns: [{ pathname: "/images/**" }],
        },
        async headers() {
          return [
            { source: "/:path*", headers: securityHeaders },
            {
              // Product photos change only when the catalogue is rebuilt; cache for a week.
              source: "/images/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
            },
          ];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
