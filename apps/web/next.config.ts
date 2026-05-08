import path from "node:path";
import type { NextConfig } from "next";

// In a pnpm workspace the standalone output needs to know the monorepo root,
// otherwise Next traces too few files and the runtime image breaks.
const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../../"),
  // Restrict image optimization to known media hosts. Unlisted hosts produce
  // a build-time error rather than silently 404 — desirable.
  images: {
    remotePatterns: [
      // Production CDN (MinIO behind Caddy at cdn.wellsgroup.io).
      { protocol: "https", hostname: "cdn.wellsgroup.io" },
      // Strapi serves /uploads/* before the S3 plugin moves them — covers
      // the brief window during admin upload before async S3 sync completes.
      { protocol: "https", hostname: "api.wellsgroup.io" },
      // Local dev (Strapi + MinIO on localhost).
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "http", hostname: "localhost" },
    ],
    // AVIF first, WebP fallback. Browsers without either get the original.
    formats: ["image/avif", "image/webp"],
  },
  // Production: never expose the Next dev banner / source maps to the public bundle.
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
};

export default nextConfig;
